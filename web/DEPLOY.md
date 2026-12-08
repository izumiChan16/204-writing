# 腾讯云 1Panel 上线与自动构建指南

本站采用 **纯前端静态构建（React + Vite）+ Hash 路由（`#/study`）**，无后端、无数据库，个人进度保存在浏览器本地并支持 JSON 导入/导出备份。  
构建脚本 `prebuild` 会在每次构建时**自动读取仓库中的最新 Markdown 笔记**（`logs/grammar-errors.md`、`logs/progress.md`、`docs/past-exams-index.md`、`sources/models/past-exam-models-2010-2026.md`），因此在服务器上自动构建后，**你每天新练的错题与进度也会同步上线**。

---

## 方案一（推荐）：GitHub + 1Panel 计划任务全自动拉取与构建

**日常开发与更新工作流**：
- 本地只需正常改代码、写作文练习，更新完直接执行一行：
  ```powershell
  cd c:\Users\izumi\Documents\dev\writing\web
  pnpm git:push
  ```
  （或者按常规执行 `git add -A`、`git commit`、`git push origin main`）
- 代码推到 `https://github.com/izumiChan16/204-writing.git` 后，1Panel 服务器会自动拉取变更并在服务器完成构建，无需手工打包或传 zip。

### 1Panel 一次性配置步骤（约 3 分钟）

1. **创建静态网站**：
   - 登录 1Panel → 左侧菜单 **「网站」** → **「创建网站」** → 选择 **「静态网站」**；
   - **主域名**：填写已备案域名（如 `writing.yourdomain.com`）；若暂未备案，先填服务器公网 IP 或使用自定义端口（如 `8088`）；
   - 创建完成后，点击站点名称进入管理或点击右侧目录图标，记下它的 **网站根目录（`index` 目录）绝对路径**，通常形如：  
     `/opt/1panel/apps/openresty/openresty/www/sites/你的站点名/index`

2. **创建自动构建计划任务**：
   - 打开 1Panel 左侧 **「计划任务」** → **「创建计划任务」**；
   - **任务类型**：`Shell 脚本`；
   - **任务名称**：`204-writing 自动构建部署`；
   - **执行周期**：建议 **每 15 分钟** 或 **每小时**（脚本内置 commit SHA 对比，没新提交时 **1 秒跳过、零 CPU/流量浪费**；每次你刚 push 完想立刻生效，也可直接在计划任务列表点一下 **「执行」** 按钮）；
   - **脚本内容**（把第一行路径替换成你第 1 步记下的真实 `index` 目录）：
     ```bash
     export SITE_INDEX_DIR="/opt/1panel/apps/openresty/openresty/www/sites/你的站点名/index"
     [ -d /opt/204-writing/.git ] || git clone --branch main --depth 1 https://github.com/izumiChan16/204-writing.git /opt/204-writing
     bash /opt/204-writing/web/scripts/1panel-deploy.sh
     ```

3. **首次点击执行并查看日志**：
   - 保存后点击该任务右侧 **「执行」**，再点 **「日志」** 即可看到完整拉取与构建过程。
   - 脚本会自动检测环境：如果服务器宿主机已装 Node >= 20 + pnpm 则直接编译；如果没有，则**自动调用 1Panel 自带的 Docker 启一次性 `node:22-alpine` 容器编译**（并把 `.pnpm-store` 缓存在 `/opt/204-writing/.pnpm-store`，第二次起只需十余秒）。
   - 部署同步时只会清理 `assets/` 与 `index.html`，**绝不会误删 `.well-known` 目录**，不影响 1Panel 的 Let's Encrypt HTTPS 证书自动续签。

### 腾讯云服务器实用排坑提示

- **1. Docker 拉取镜像慢 / 超时**：  
  在 1Panel 左侧 **「容器」→「配置」→「镜像加速」** 中填入腾讯云内网镜像源（或可用的国内镜像加速地址）后保存。
- **2. 需要强制重新构建（即使远端没有新 commit）**：  
  在计划任务脚本顶部加一行 `export FORCE_BUILD=1`，或者手动在服务器终端执行：
  ```bash
  SITE_INDEX_DIR="/opt/1panel/apps/openresty/openresty/www/sites/你的站点名/index" \
    bash /opt/204-writing/web/scripts/1panel-deploy.sh --force
  ```
- **3. 如果日后把 GitHub 仓库改成了 Private（私有）**：  
  生成一个只读仓库权限（`Contents: Read-only`）的 GitHub Personal Access Token，在脚本最前面加：
  ```bash
  export REPO_URL="https://<你的GitHub用户名>:<你的PAT>@github.com/izumiChan16/204-writing.git"
  ```
  如果服务器此前已用无密码 URL 克隆过 `/opt/204-writing`，记得更新该仓库 remote：`git -C /opt/204-writing remote set-url origin "$REPO_URL"`。
- **4. 宿主机直接克隆国内网络拉取 GitHub 慢**：  
  可先试能否正常 `git clone`；如偶尔抽风，可在服务器配置 GitHub 代理或临时切换使用下方「方案二」。

---

## 方案二（离线兜底）：本地打包 zip 上传到 1Panel / 宝塔面板

如果某次服务器网络抽风无法拉取 GitHub，可随时在本地打好成品包直接拖进面板：

1. 在本地运行一键打包：
   ```powershell
   cd c:\Users\izumi\Documents\dev\writing\web
   pnpm package:zip
   ```
   会在 `web/` 生成 `dist-release.zip`。
2. 在 **1Panel**（网站 → 网站目录）或 **宝塔面板**（网站 → 根目录，PHP 选纯静态）中删除默认 `index.html`，上传并解压 `dist-release.zip`，保证根目录直接看到 `index.html` 与 `assets/`。

---

## 常见访问与安全设置

1. **刷新页面会不会 404？**  
   **不会。** 本站全部使用 Hash 路由（如 `/#/exams/2025`），无需配置复杂的 `try_files` 伪静态规则，纯静态模式开箱即用。
2. **可选 Nginx 静态资源长缓存**：
   ```nginx
   location /assets/ {
       expires 30d;
       add_header Cache-Control "public, immutable";
   }
   location = /index.html {
       add_header Cache-Control "no-cache";
   }
   ```
3. **HTTPS 与端口放行**：
   - 使用已备案域名时，在 1Panel 站点 **「HTTPS」** 中勾选启用并一键申请 Let's Encrypt 免费证书；
   - 腾讯云控制台「轻量应用服务器防火墙」或「云服务器安全组」务必放行 **80 / 443**（或自定义端口）。
4. **电脑与手机之间同步学习进度**：  
   在电脑端打开 **「冲刺看板」→「导出学习记录 JSON」**，手机打开网站后点击 **「导入 JSON 恢复」** 即可无缝迁移所有 FSRS 记忆进度、已免疫错题与收藏。
