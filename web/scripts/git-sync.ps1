param(
  [string]$Message = "",
  [switch]$SkipBuild
)

$ErrorActionPreference = "Stop"
$WebRoot = Resolve-Path (Join-Path $PSScriptRoot "..")
$RepoRoot = Resolve-Path (Join-Path $WebRoot "..")

if (-not (Test-Path (Join-Path $RepoRoot ".git"))) {
  throw "当前目录尚未初始化 Git 仓库：$RepoRoot"
}

if (-not $SkipBuild) {
  Set-Location $WebRoot
  Write-Host "==> 0/3 本地预构建检查 (pnpm build)..." -ForegroundColor Cyan
  pnpm build
  if ($LASTEXITCODE -ne 0) {
    throw "本地构建未通过（退出码：$LASTEXITCODE），已取消推送！请先修复报错后再 push。"
  }
}

Set-Location $RepoRoot
$Changes = git status --porcelain
if ($LASTEXITCODE -ne 0) {
  throw "git status 检查失败，退出码：$LASTEXITCODE"
}

if (-not $Changes) {
  Write-Host "工作区没有需要提交的变更，已是最新状态。" -ForegroundColor Yellow
  exit 0
}

if ([string]::IsNullOrWhiteSpace($Message)) {
  $Timestamp = Get-Date -Format "yyyy-MM-dd HH:mm"
  $Message = "chore: sync writing notes and web ($Timestamp)"
}

Write-Host "==> 1/3 暂存变更 (git add -A)..." -ForegroundColor Cyan
git add -A
if ($LASTEXITCODE -ne 0) {
  throw "git add 失败，退出码：$LASTEXITCODE"
}

Write-Host "==> 2/3 提交变更：$Message" -ForegroundColor Cyan
git commit -m $Message
if ($LASTEXITCODE -ne 0) {
  throw "git commit 失败，退出码：$LASTEXITCODE"
}

Write-Host "==> 3/3 推送到 GitHub (origin main)..." -ForegroundColor Cyan
git push origin main
if ($LASTEXITCODE -ne 0) {
  throw "git push 失败，退出码：$LASTEXITCODE"
}

Write-Host "推送完成！1Panel 5 分钟定时任务检查到新提交后会自动构建发布。" -ForegroundColor Green
