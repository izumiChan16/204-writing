$ErrorActionPreference = "Stop"
$WebRoot = Resolve-Path (Join-Path $PSScriptRoot "..")
Set-Location $WebRoot

Write-Host "==> 1/2 同步最新 Markdown 笔记并执行生产构建..." -ForegroundColor Cyan
pnpm build
if ($LASTEXITCODE -ne 0) {
  throw "pnpm build 失败，退出码：$LASTEXITCODE"
}

$DistDir = Join-Path $WebRoot "dist"
$ZipPath = Join-Path $WebRoot "dist-release.zip"

if (Test-Path $ZipPath) {
  Remove-Item $ZipPath -Force
}

Write-Host "==> 2/2 打包静态产物为 dist-release.zip..." -ForegroundColor Cyan
Compress-Archive -Path (Join-Path $DistDir "*") -DestinationPath $ZipPath -CompressionLevel Optimal

$Info = Get-Item $ZipPath
$SizeKb = [Math]::Round($Info.Length / 1KB, 1)
Write-Host "打包完成：$($Info.FullName) ($SizeKb KB)" -ForegroundColor Green
Write-Host "下一步：直接上传该 zip 到宝塔面板 / 1Panel 静态站点根目录并解压即可。" -ForegroundColor Yellow
