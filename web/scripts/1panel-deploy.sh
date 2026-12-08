#!/usr/bin/env bash
set -euo pipefail

# ==============================================================================
# 一页写作 · 1Panel 自动拉取 GitHub 源码并构建部署脚本
# 自动识别当前仓库目录，兼容非 root 用户仓库 + 1Panel(root) 计划任务权限
# ==============================================================================

SCRIPT_DIR=$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)
DEFAULT_REPO_DIR=$(cd "$SCRIPT_DIR/../.." && pwd)

REPO_URL="${REPO_URL:-https://github.com/izumiChan16/204-writing.git}"
BRANCH="${BRANCH:-main}"
REPO_DIR="${REPO_DIR:-$DEFAULT_REPO_DIR}"
SITE_INDEX_DIR="${SITE_INDEX_DIR:-}"
STATE_FILE="${STATE_FILE:-${REPO_DIR}/.last-deployed-commit}"
NPM_REGISTRY="${NPM_REGISTRY:-https://registry.npmmirror.com}"
NODE_IMAGE="${NODE_IMAGE:-node:22-alpine}"
PNPM_VERSION="${PNPM_VERSION:-10.12.3}"
PNPM_STORE_DIR="${PNPM_STORE_DIR:-${REPO_DIR}/.pnpm-store}"
FORCE_BUILD="${FORCE_BUILD:-0}"

for arg in "$@"; do
  case "$arg" in
    --force|-f)
      FORCE_BUILD=1
      ;;
  esac
done

START_TS=$(date +%s)

log() {
  printf '[%s] %s\n' "$(date '+%Y-%m-%d %H:%M:%S')" "$*"
}

fail() {
  printf '[%s] [ERROR] %s\n' "$(date '+%Y-%m-%d %H:%M:%S')" "$*" >&2
  exit 1
}

run_git() {
  git -c "safe.directory=${REPO_DIR}" -C "$REPO_DIR" "$@"
}

# 1. 校验必填站点目录环境变量
if [ -z "$SITE_INDEX_DIR" ]; then
  fail "未设置环境变量 SITE_INDEX_DIR！请先设置成 1Panel 静态网站的根目录路径，例如：export SITE_INDEX_DIR=\"/opt/1panel/apps/openresty/openresty/www/sites/你的域名/index\""
fi

case "$SITE_INDEX_DIR" in
  *你的站点名*|*你的域名*|*\<*|*\>*)
    fail "SITE_INDEX_DIR 仍包含占位符（$SITE_INDEX_DIR），请替换为 1Panel 实际静态站点目录路径。"
    ;;
esac

if [ ! -d "$SITE_INDEX_DIR" ]; then
  fail "SITE_INDEX_DIR 目录不存在：$SITE_INDEX_DIR（请先在 1Panel 面板创建好静态网站并确认根目录路径）。"
fi

# 2. 并发锁（防 5 分钟定时任务重叠执行）
LOCK_DIR="/tmp/204-writing-deploy.lock"
if ! mkdir "$LOCK_DIR" 2>/dev/null; then
  log "[SKIP] 已有构建任务正在运行中（锁目录：$LOCK_DIR），本次跳过。"
  exit 0
fi
cleanup() {
  rmdir "$LOCK_DIR" 2>/dev/null || true
}
trap cleanup EXIT INT TERM

# 3. 拉取代码并对比「上次成功发布的提交」
if ! command -v git >/dev/null 2>&1; then
  fail "服务器未安装 git，请先安装 git（如 apt install -y git）。"
fi

LAST_DEPLOYED_SHA=""
if [ -f "$STATE_FILE" ]; then
  LAST_DEPLOYED_SHA=$(tr -d ' \t\r\n' < "$STATE_FILE")
fi
SHORT_OLD="none"
if [ -n "$LAST_DEPLOYED_SHA" ]; then
  SHORT_OLD=$(printf '%.7s' "$LAST_DEPLOYED_SHA")
fi

if [ ! -d "$REPO_DIR/.git" ]; then
  log "首次克隆仓库 ($BRANCH)：$REPO_URL -> $REPO_DIR"
  mkdir -p "$(dirname "$REPO_DIR")"
  git clone --branch "$BRANCH" --depth 1 "$REPO_URL" "$REPO_DIR"
  REMOTE_SHA=$(run_git rev-parse HEAD)
else
  log "检查远端更新 ($BRANCH) | 仓库：$REPO_DIR"
  run_git fetch origin "$BRANCH" --depth 1
  REMOTE_SHA=$(run_git rev-parse "origin/$BRANCH")
  run_git reset --hard "origin/$BRANCH" >/dev/null
fi

REPO_UID=$(stat -c '%u' "$REPO_DIR" 2>/dev/null || id -u)
REPO_GID=$(stat -c '%g' "$REPO_DIR" 2>/dev/null || id -g)
CURRENT_UID=$(id -u)

restore_repo_ownership() {
  if [ "$CURRENT_UID" = "0" ] && [ "$REPO_UID" != "0" ]; then
    for target in \
      "$REPO_DIR/.git" \
      "$REPO_DIR/web/dist" \
      "$REPO_DIR/web/node_modules" \
      "$REPO_DIR/web/src/data/generated" \
      "$PNPM_STORE_DIR"; do
      if [ -e "$target" ]; then
        chown -R "${REPO_UID}:${REPO_GID}" "$target"
      fi
    done
    case "$STATE_FILE" in
      "$REPO_DIR"/*)
        if [ -e "$STATE_FILE" ]; then
          chown "${REPO_UID}:${REPO_GID}" "$STATE_FILE"
        fi
        ;;
    esac
  fi
}

SHORT_NEW=$(printf '%.7s' "$REMOTE_SHA")

if [ "$LAST_DEPLOYED_SHA" = "$REMOTE_SHA" ] && [ "$FORCE_BUILD" != "1" ] && [ -f "$SITE_INDEX_DIR/index.html" ]; then
  restore_repo_ownership
  log "[SKIP] 上次成功发布提交 ($SHORT_NEW) 已是最新，且站点 index.html 存在，跳过本次构建。"
  exit 0
fi

if [ "$LAST_DEPLOYED_SHA" != "$REMOTE_SHA" ]; then
  log "检测到待发布提交：$SHORT_OLD -> $SHORT_NEW，开始构建..."
else
  log "强制重新构建提交：$SHORT_NEW"
fi

if [ ! -f "$REPO_DIR/web/package.json" ]; then
  fail "未找到 $REPO_DIR/web/package.json，请检查仓库结构。"
fi

# 4. 双模式构建（优先宿主机 Node>=20 + pnpm，否则使用 1Panel 自带 Docker 容器）
USE_HOST=0
if command -v node >/dev/null 2>&1 && command -v pnpm >/dev/null 2>&1; then
  NODE_MAJOR=$(node -p "parseInt(process.versions.node.split('.')[0], 10)" 2>/dev/null || echo 0)
  if [ "$NODE_MAJOR" -ge 20 ]; then
    USE_HOST=1
  fi
fi

if [ "$USE_HOST" = "1" ]; then
  log "使用宿主机 Node ($(node -v)) + pnpm ($(pnpm -v)) 构建..."
  (
    cd "$REPO_DIR/web"
    export NODE_OPTIONS="--max-old-space-size=1536"
    pnpm install --frozen-lockfile --registry="$NPM_REGISTRY"
    pnpm build
  )
else
  if ! command -v docker >/dev/null 2>&1; then
    fail "宿主机既无 Node >= 20 + pnpm，也未找到 docker 命令，无法构建。"
  fi
  log "使用 Docker 容器 ($NODE_IMAGE) 自动构建（启用持久 pnpm store：$PNPM_STORE_DIR）..."
  mkdir -p "$PNPM_STORE_DIR"
  docker run --rm \
    -e NODE_OPTIONS="--max-old-space-size=1536" \
    -e npm_config_registry="$NPM_REGISTRY" \
    -e NPM_CONFIG_PREFIX="/pnpm-store/npm-global" \
    -e HOME="/tmp" \
    -v "$REPO_DIR:/workspace" \
    -v "$PNPM_STORE_DIR:/pnpm-store" \
    -w /workspace/web \
    "$NODE_IMAGE" \
    sh -c "export PATH=\"/pnpm-store/npm-global/bin:\$PATH\"; command -v pnpm >/dev/null 2>&1 || npm i -g pnpm@${PNPM_VERSION} --registry=${NPM_REGISTRY}; pnpm install --frozen-lockfile --store-dir /pnpm-store --registry=${NPM_REGISTRY} && pnpm build"
fi

# 5. 零中断发布：先复制静态资源 -> 再原子切换 index.html -> 最后清理旧哈希文件（保护 .well-known）
DIST_DIR="$REPO_DIR/web/dist"
if [ ! -f "$DIST_DIR/index.html" ]; then
  restore_repo_ownership
  fail "构建产物缺失：$DIST_DIR/index.html 未生成（未更新发布记录 $STATE_FILE，下次任务将自动重试）。"
fi

log "1/3 复制新静态资源到站点目录：$SITE_INDEX_DIR"
mkdir -p "$SITE_INDEX_DIR/assets"
if [ -d "$DIST_DIR/assets" ]; then
  cp -a "$DIST_DIR/assets/." "$SITE_INDEX_DIR/assets/"
fi
find "$DIST_DIR" -mindepth 1 -maxdepth 1 ! -name 'index.html' ! -name 'assets' -exec cp -a {} "$SITE_INDEX_DIR/" \;

log "2/3 原子切换入口 HTML..."
cp -f "$DIST_DIR/index.html" "$SITE_INDEX_DIR/.index.html.tmp"
mv -f "$SITE_INDEX_DIR/.index.html.tmp" "$SITE_INDEX_DIR/index.html"

log "3/3 清理已淘汰的旧哈希资源（保留 .well-known 等系统目录）..."
if [ -d "$SITE_INDEX_DIR/assets" ] && [ -d "$DIST_DIR/assets" ]; then
  for old_file in "$SITE_INDEX_DIR/assets/"*; do
    [ -e "$old_file" ] || continue
    base_name=$(basename "$old_file")
    if [ ! -e "$DIST_DIR/assets/$base_name" ]; then
      rm -rf "$old_file"
    fi
  done
fi

# 6. 全部成功后记录本次发布 commit SHA，并恢复非 root 用户对仓库目录的属主
mkdir -p "$(dirname "$STATE_FILE")"
printf '%s\n' "$REMOTE_SHA" > "$STATE_FILE"
restore_repo_ownership

END_TS=$(date +%s)
ELAPSED=$((END_TS - START_TS))
log "[DONE] 发布完成！Commit: $SHORT_OLD -> $SHORT_NEW ｜ 发布记录已更新 ($STATE_FILE) ｜ 耗时: ${ELAPSED}s"
