# 腾讯云 1Panel 自动构建与发版指南（对齐 408 生产流程）

本站前端采用 **静态构建（React + Vite）+ Hash 路由（`#/study`）**，支持纯本地持久化，并可选配 **极简单人云端同步服务（`/api/sync`）** 实现手机/电脑跨设备自动同步学习进度。  
每次构建前 `prebuild` 会自动解析仓库最新的 Markdown 笔记（`logs/grammar-errors.md`、`logs/progress.md`、`docs/past-exams-index.md`、`sources/models/past-exam-models-2010-2026.md`），因此在服务器构建成功后，你的练习进度与踩坑记录也会同步上线。

---

## 日常开发和发版节奏

```text
本地修改代码/更新笔记 → pnpm dev 预览 → pnpm build 构建通过 → 推送 main
→ 1Panel 每 5 分钟检查一次 → 对比上次成功发布提交 → 服务器构建 → 原子切换上线
```

- **日常本地开发**：
  ```powershell
  cd c:\Users\izumi\Documents\dev\writing\web
  pnpm install   # 首次拉取后执行；严格锁版本可用 pnpm install --frozen-lockfile
  pnpm dev       # 本地实时预览
  ```
- **准备发版上线**：直接运行一行命令（内置先跑 `pnpm build`，构建通过才 `git add / commit / push origin main`）：
  ```powershell
  pnpm git:push
  ```
  *(未完成的草稿或实验性改动可先留在本地独立分支，只把验证通过的内容合并/推送到 `main`。)*

---

## 方案一（推荐）：1Panel 四步接入清单

> 与你现有的 408 项目共用同一台服务器与 OpenResty（80/443），但使用**独立的仓库目录、站点目录、包装脚本与发布记录文件（`.last-deployed-commit`）**，互不干扰。

### 1. GitHub 仓库与只读拉取配置
- 本项目仓库：`https://github.com/izumiChan16/204-writing.git`
- **当前为 Public 仓库**：服务器可以直接免密 HTTPS 克隆与拉取，无需配置密钥。
- **如果日后把仓库改为 Private（私有）**，推荐按 408 同款方式配**只读 Deploy Key**：
  1. 在服务器 SSH 终端生成一把本项目专用的密钥：
     ```bash
     ssh-keygen -t ed25519 -C "204-writing-deploy" -f ~/.ssh/id_ed25519_204_writing -N ""
     cat ~/.ssh/id_ed25519_204_writing.pub
     ```
  2. 打开 GitHub 仓库 → **Settings → Deploy keys → Add deploy key**，粘贴公钥，**不要勾选** Allow write access（保持只读）；
  3. 在服务器 `~/.ssh/config` 追加一段独立 Host 别名（与 408 的 key 完全隔离）：
     ```sshconfig
     Host github-204-writing
       HostName github.com
       User git
       IdentityFile ~/.ssh/id_ed25519_204_writing
       IdentitiesOnly yes
     ```
  4. 后续克隆地址改用 `git@github-204-writing:izumiChan16/204-writing.git`。

### 2. 在 1Panel 创建独立静态网站
1. 登录 1Panel → **「网站」→「创建网站」→「静态网站」**；
2. 填入为本项目准备的独立域名，并记下站点根目录绝对路径（如 `/opt/1panel/apps/openresty/openresty/www/sites/writing.你的域名/index`）；
3. 同一台服务器上的多个站点共用 OpenResty 80/443 即可。在站点设置 → **「HTTPS」** 中申请 **Let's Encrypt 证书** 并开启自动续签；
4. **单页应用回退（可选配置）**：在站点配置文件中可加入 `/index.html` 回退规则（本站默认使用 Hash 路由 `#/study` 本身刷新不 404，加上回退更稳妥）：
   ```nginx
   location / {
       try_files $uri $uri/ /index.html;
   }
   location /assets/ {
       expires 30d;
       add_header Cache-Control "public, immutable";
   }
   location = /index.html {
       add_header Cache-Control "no-cache";
   }
   ```

### 3. 在服务器用户目录 clone 并配置独立发布脚本
SSH 登录腾讯云服务器（非 root 用户完全不需要动 `/opt`），直接放在你自己的项目目录：

```bash
# 1) 克隆代码到你的项目目录（Private 仓库换用 git@github-204-writing:...）
mkdir -p /home/ubuntu/kaoyan_projects
git clone --branch main --depth 1 https://github.com/izumiChan16/204-writing.git /home/ubuntu/kaoyan_projects/204-writing

# 2) 创建本项目独立的发布入口脚本（把站点目录换成你第 2 步的真实路径）
cat << 'EOF' > /home/ubuntu/kaoyan_projects/deploy-204-writing.sh
#!/usr/bin/env bash
set -euo pipefail

export REPO_DIR="/home/ubuntu/kaoyan_projects/204-writing"
export SITE_INDEX_DIR="/opt/1panel/apps/openresty/openresty/www/sites/你的站点名/index"
export STATE_FILE="/home/ubuntu/kaoyan_projects/.last-deployed-204-writing"

bash "${REPO_DIR}/web/scripts/1panel-deploy.sh" "$@"
EOF
chmod +x /home/ubuntu/kaoyan_projects/deploy-204-writing.sh
```

> **核心发布脚本 [1panel-deploy.sh](scripts/1panel-deploy.sh) 的发布保障**：
> - 自动识别脚本所在仓库目录，并自动通过 `safe.directory` 与属主恢复（`chown`）兼容 **1Panel 计划任务（root 身份）操作 `ubuntu` 用户的仓库目录**，不会引发 Git 权限报错或锁死 `ubuntu` 用户权限；
> - 对比 `origin/main` 与独立发布记录 `STATE_FILE`：只有存在新提交（或上次构建失败未写入记录）才执行构建；
> - 优先用宿主机 Node >= 20 + pnpm，若宿主机未安装则自动调用 1Panel 的 Docker（`node:22-alpine` + 持久化 `.pnpm-store` 缓存全局 `pnpm` 与依赖 + `npmmirror` 源）编译；
> - 零中断原子发布：**先复制 `assets/` 等新静态资源 → 再通过临时文件 `mv -f` 原子切换 `index.html` → 最后清理已淘汰的旧哈希文件**（绝不触碰 `.well-known` 证书目录）；
> - 全部完成后才把最新 commit SHA 写入 `STATE_FILE`。

### 4. 在 1Panel 添加 Shell 计划任务并首次执行
1. 打开 1Panel 左侧 **「计划任务」→「创建计划任务」**；
2. **任务类型**：`Shell 脚本`；**执行节点**：设为主机执行；
3. **任务名称**：`204-writing 自动构建发布`；
4. **执行周期**：Cron 填 `*/5 * * * *`（每 5 分钟检查一次；无新提交时 1 秒跳过，有新提交时自动拉取并发布）；
5. **脚本内容**：
   ```bash
   bash /home/ubuntu/kaoyan_projects/deploy-204-writing.sh
   ```
6. 保存后，直接在计划任务列表点击 **「执行」** 即可完成首次拉取构建与上线（因为 1Panel 站点目录通常归属 root，在面板点「执行」最省心；如果要在 SSH 终端手动测试可加 `sudo bash /home/ubuntu/kaoyan_projects/deploy-204-writing.sh`）。每次结果均可在 **「日志」** 中查看。

---

## 常用维护命令（服务器终端）

- **强制忽略 commit 对比重新构建一次**：
  ```bash
  sudo bash /home/ubuntu/kaoyan_projects/deploy-204-writing.sh --force
  ```
- **Docker 镜像加速**（若首次使用 Docker 拉取 `node:22-alpine` 较慢）：在 1Panel **「容器 → 配置 → 镜像加速」** 配置腾讯云内网镜像源即可。

---

## 方案二（离线兜底）：本地打包 zip 手动上传

若服务器临时网络受限无法连 GitHub，可在本地运行 `pnpm package:zip` 生成 `web/dist-release.zip`，在 1Panel 网站根目录上传解压即可。

---

## 附：开启单人跨设备云端同步（1Panel 自建 `/api/sync`）

> 零外部依赖（仅用 `node:22-alpine` 内置模块），只监听服务器本机 `127.0.0.1:8787`，通过 1Panel OpenResty 反向代理 `/api/sync` 暴露给同域前端；使用共享口令 `SYNC_TOKEN` 校验，每次写入前自动在 `data/backups/` 保留最多 20 份历史快照，防误删或覆盖。

### 1. 在服务器启动同步容器（首次 1 分钟配置）

SSH 登录服务器，在仓库的 `web/server` 目录下写入你自定义的口令并启动容器：

```bash
cd /home/ubuntu/kaoyan_projects/204-writing/web/server

# 复制环境变量模板并设置自己的强口令（建议 16 位以上随机字符）
cp .env.example .env
# 编辑 .env，将 SYNC_TOKEN 改成你自己的口令（如用 openssl rand -hex 24 生成）
sed -i "s/^SYNC_TOKEN=.*/SYNC_TOKEN=$(openssl rand -hex 24)/" .env
cat .env   # 记下这串 SYNC_TOKEN，待会填进手机/电脑网页里

# 启动后台服务（自动绑定 127.0.0.1:8787，重启服务器后自动拉起）
docker compose up -d

# 本机健康检查（返回 {"ok":true,...} 即成功）
curl -s http://127.0.0.1:8787/api/sync/health
```

> 说明：`web/server/.env` 和 `web/server/data/` 均已加入 `.gitignore`，1Panel 定时任务 `git reset --hard` 更新前端时**不会**触碰你的口令和同步数据。如需把数据目录放在仓库外，可在 `.env` 中设置 `SYNC_DATA_DIR=/home/ubuntu/kaoyan_projects/204-writing-sync-data`。

### 2. 在 1Panel 静态网站配置 `/api/sync` 反向代理

打开 1Panel → **「网站」→ 找到本项目站点 →「配置」→「配置文件」**（或「反向代理」），在 `server { ... }` 中加入以下规则并保存重载：

```nginx
location ^~ /api/sync {
    proxy_pass http://127.0.0.1:8787;
    proxy_http_version 1.1;
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
    add_header Cache-Control "no-store";
}
```

配置完成后在浏览器或终端验证 `https://你的域名/api/sync/health`，返回 `{"ok":true,...}` 即联通。

### 3. 在电脑 / 手机网页启用自动同步

1. 打开网站进入 **「冲刺看板」→「偏好设置 & 云端同步」**；
2. 同步地址保持默认 `/api/sync`，粘贴第 1 步记下的 `SYNC_TOKEN`，点击 **「保存并立即同步」**；
3. 之后每台设备在页面打开、切回前台或进度变动 1.5 秒后都会自动静默同步，无需手动操作；离线或服务端暂不可用时自动退回本地 `localStorage`，恢复联网后自动续传。
