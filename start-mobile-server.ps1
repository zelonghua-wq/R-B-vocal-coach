$ErrorActionPreference = "Stop"
$Here = Split-Path -Parent $MyInvocation.MyCommand.Path
$Node = "C:\Users\Administrator\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe"
Set-Location $Here
Write-Host ""
Write-Host "R&B 声乐教练手机访问服务已启动"
Write-Host "电脑本机: http://127.0.0.1:8766/"
Write-Host "手机访问: 请先确认手机和电脑在同一个 Wi-Fi，然后打开 http://你的电脑IP:8766/"
Write-Host "如果当前电脑 IP 是 192.168.5.98，则手机打开: http://192.168.5.98:8766/"
Write-Host ""
Write-Host "保持这个窗口不要关闭；关闭窗口后手机网址会停止。"
Write-Host ""
& $Node ".\mobile-server.mjs"
