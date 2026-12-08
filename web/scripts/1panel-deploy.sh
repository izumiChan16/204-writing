#!/usr/bin/env bash
set -euo pipefail

# ==============================================================================
# 一页写作 · 1Panel 自动拉取 GitHub 源码并构建部署脚本
# 适用场景：1Panel「计划任务 -> Shell 脚本」定时检查或手动立即执行
# ==============================================================================

REPO_URL="${REPO_URL:-https://github.com/izumiChan16/204-writing.git}"
BRANCH="${BRANCH:-main}"
REPO_DIR="${REPO_DIR:-/opt/204-writing}"
SITE_INDEX_DIR="${SITE_INDEX_DIR:-}"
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

# 2. 并发锁（防计划任务重叠执行）
LOCK_DIR="/tmp/204-writing-deploy.lock"
if ! mkdir "$LOCK_DIR" 2>/dev/null; then
  log "[SKIP] 已有构建任务正在运行中（锁目录：$LOCK_DIR），本次跳过。"
  exit 0
fi
cleanup() {
  rmdir "$LOCK_DIR" 2>/dev/null || true
}
trap cleanup EXIT INT TERM

# 3. 拉取代码并对比 commit 变更
NEEDS_BUILD=0
OLD_SHA="none"
NEW_SHA="none"

if ! command -v git >/dev/null 2>&1; then
  fail "服务器未安装 git，请先安装 git（如 apt install -y git 或 yum install -y git）。"
fi

if [ ! -d "$REPO_DIR/.git" ]; then
  log "首次克隆仓库 ($BRANCH)：$REPO_URL -> $REPO_DIR"
  mkdir -p "$(dirname "$REPO_DIR")"
  git clone --branch "$BRANCH" --depth 1 "$REPO_URL" "$REPO_DIR"
  NEW_SHA=$(git -C "$REPO_DIR" rev-parse --short HEAD)
  NEEDS_BUILD=1
else
  OLD_SHA=$(git -C "$REPO_DIR" rev-parse --short HEAD)
  FULL_LOCAL=$(git -C "$REPO_DIR" rev-parse HEAD)
  log "检查远端更新 ($BRANCH)..."
  git -C "$REPO_DIR" fetch origin "$BRANCH" --depth 1
  FULL_REMOTE=$(git -C "$REPO_DIR" rev-parse "origin/$BRANCH")
  NEW_SHA=$(git -C "$REPO_DIR" rev-parse --short "origin/$BRANCH")

  if [ "$FULL_LOCAL" = "$FULL_REMOTE" ] && [ "$FORCE_BUILD" != "1" ] && [ -f "$SITE_INDEX_DIR/index.html" ]; then
    log "[SKIP] 已是最新提交 ($NEW_SHA)，且站点 index.html 存在，跳过本次构建。"
    exit 0
  fi

  if [ "$FULL_LOCAL" != "$FULL_REMOTE" ]; then
    log "发现新提交：$OLD_SHA -> $NEW_SHA，同步工作区..."
    git -C "$REPO_DIR" reset --hard "origin/$BRANCH"
  else
    log "强制重新构建当前提交：$NEW_SHA"
  fi
  NEEDS_BUILD=1
fi

if [ "$NEEDS_BUILD" = "1" ]; then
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
      -v "$REPO_DIR:/workspace" \
      -v "$PNPM_STORE_DIR:/pnpm-store" \
      -w /workspace/web \
      "$NODE_IMAGE" \
      sh -c "npm i -g pnpm@${PNPM_VERSION} --registry=${NPM_REGISTRY} && pnpm install --frozen-lockfile --store-dir /pnpm-store --registry=${NPM_REGISTRY} && pnpm build"
  fi

  # 5. 安全同步产物到 1Panel 静态站点目录（保留 .well-known 等系统目录）
  DIST_DIR="$REPO_DIR/web/dist"
  if [ ! -f "$DIST_DIR/index.html" ]; then
    fail "构建产物缺失：$DIST_DIR/index.html 未生成。"
  fi

  log "同步构建产物到站点目录：$SITE_INDEX_DIR"
  rm -rf "$SITE_INDEX_DIR/assets"
  rm -f "$SITE_INDEX_DIR/index.html"
  cp -a "$DIST_DIR/." "$SITE_INDEX_DIR/"

  END_TS=$(date +%s)
  ELAPSED=$((END_TS - START_TS))
  log "[DONE] 部署完成！Commit: $OLD_SHA -> $NEW_SHA ｜ 总耗时: ${ELAPSED}s"
fi
