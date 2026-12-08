param(
  [string]$Message = ""
)

$ErrorActionPreference = "Stop"
$RepoRoot = Resolve-Path (Join-Path $PSScriptRoot "..\..")
Set-Location $RepoRoot

if (-not (Test-Path (Join-Path $RepoRoot ".git"))) {
  throw "当前目录尚未初始化 Git 仓库：$RepoRoot"
}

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

Write-Host "推送完成！1Panel 计划任务将在下次检查时自动拉取并重建站点（也可在面板点击「立即执行」）。" -ForegroundColor Green
