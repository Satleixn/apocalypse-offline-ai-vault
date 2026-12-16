@echo off
setlocal EnableExtensions
chcp 65001 >nul 2>&1
cd /d "%~dp0"

set "VAULT_ROOT=%~dp0"
if not defined PORT set "PORT=3000"
if not defined NODE_DIST_BASE set "NODE_DIST_BASE=https://nodejs.org/dist"

set "DO_REBUILD=0"
set "NO_PAUSE=0"
for %%A in (%*) do (
  if /i "%%~A"=="--rebuild" set "DO_REBUILD=1"
  if /i "%%~A"=="--no-pause" set "NO_PAUSE=1"
)

set "PAUSE_ON_ERROR=0"
if "%NO_PAUSE%"=="0" (
  set "RAW_CMD=%CMDCMDLINE%"
  setlocal EnableDelayedExpansion
  if /i not "!RAW_CMD: /c =!"=="!RAW_CMD!" (
    endlocal & set "PAUSE_ON_ERROR=1"
  ) else (
    endlocal
  )
)

echo ============================================================
echo   Apocalypse Offline AI Vault - Windows 一键启动器
echo ============================================================
echo.

call :resolve_ps
if errorlevel 1 goto :fail

call :ensure_node
if errorlevel 1 goto :fail

call :ensure_deps
if errorlevel 1 goto :fail

call :ensure_build
if errorlevel 1 goto :fail

call :check_port
if errorlevel 1 goto :fail

echo [INFO] 正在启动本地服务 http://127.0.0.1:%PORT% ...
echo [INFO] 服务就绪后将自动打开浏览器；按 Ctrl+C 可停止运行。
echo.

start "" /b "%PS_EXE%" -NoProfile -ExecutionPolicy Bypass -Command "for ($i = 0; $i -lt 60; $i++) { try { $c = New-Object Net.Sockets.TcpClient('127.0.0.1', [int]$env:PORT); $c.Close(); Start-Process ('http://127.0.0.1:' + $env:PORT); break } catch { Start-Sleep -Milliseconds 500 } }"

call npm run start -- -p %PORT%
if errorlevel 1 (
  echo.
  echo [ERROR] 服务启动失败或异常退出。
  goto :fail
)

goto :eof

:resolve_ps
set "PS_EXE="
where pwsh >nul 2>&1
if not errorlevel 1 (
  set "PS_EXE=pwsh"
  exit /b 0
)
if exist "%SystemRoot%\System32\WindowsPowerShell\v1.0\powershell.exe" (
  set "PS_EXE=%SystemRoot%\System32\WindowsPowerShell\v1.0\powershell.exe"
  exit /b 0
)
where powershell >nul 2>&1
if not errorlevel 1 (
  set "PS_EXE=powershell"
  exit /b 0
)
echo [ERROR] 未找到 PowerShell，无法检测环境或下载运行依赖。
exit /b 1

:ensure_node
set "NODE_OK=0"

where node >nul 2>&1
if not errorlevel 1 (
  where npm >nul 2>&1
  if not errorlevel 1 (
    node -e "const [M,m]=process.versions.node.split('.').map(Number); process.exit((M>20||(M===20&&m>=9))?0:1)" >nul 2>&1
    if not errorlevel 1 (
      for /f "delims=" %%V in ('node -v') do echo [INFO] 检测到系统 Node.js %%V
      set "NODE_OK=1"
    ) else (
      for /f "delims=" %%V in ('node -v') do echo [WARN] 系统 Node.js 版本过低 ^(%%V^)，Next.js 16 需要 ^>= v20.9.0。
    )
  )
)

if "%NODE_OK%"=="1" exit /b 0

if exist "%VAULT_ROOT%.runtime\node\node.exe" (
  if exist "%VAULT_ROOT%.runtime\node\npm.cmd" (
    "%VAULT_ROOT%.runtime\node\node.exe" -e "const [M,m]=process.versions.node.split('.').map(Number); process.exit((M>20||(M===20&&m>=9))?0:1)" >nul 2>&1
    if not errorlevel 1 (
      set "PATH=%VAULT_ROOT%.runtime\node;%PATH%"
      for /f "delims=" %%V in ('node -v') do echo [INFO] 使用项目内置便携版 Node.js %%V
      exit /b 0
    )
  )
)

echo [INFO] 未检测到可用 Node.js，正在从官方源下载便携版 Node.js LTS...
set "NODE_ARCH=x64"
if /i "%PROCESSOR_ARCHITECTURE%"=="ARM64" set "NODE_ARCH=arm64"
if /i "%PROCESSOR_ARCHITEW6432%"=="ARM64" set "NODE_ARCH=arm64"

"%PS_EXE%" -NoProfile -ExecutionPolicy Bypass -Command "$ErrorActionPreference = 'Stop'; [Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12; $rt = Join-Path $env:VAULT_ROOT '.runtime'; $tmp = Join-Path $rt '.tmp'; try { $base = $env:NODE_DIST_BASE.TrimEnd('/'); $index = Invoke-RestMethod -Uri ($base + '/index.json') -TimeoutSec 30; $lts = $index | Where-Object { $_.lts -and ([int](($_.version -replace '^v','').Split('.')[0]) -ge 20) } | Select-Object -First 1; if (-not $lts) { throw 'No Node.js LTS >= 20 found in index.json' }; $ver = $lts.version; $file = 'node-' + $ver + '-win-' + $env:NODE_ARCH + '.zip'; Write-Host ('[INFO] 正在下载 ' + $file + ' ...'); if (Test-Path -LiteralPath $tmp) { Remove-Item -LiteralPath $tmp -Recurse -Force }; New-Item -ItemType Directory -Path $tmp -Force | Out-Null; $shaPath = Join-Path $tmp 'SHASUMS256.txt'; $zipPath = Join-Path $tmp $file; Invoke-WebRequest -Uri ($base + '/' + $ver + '/SHASUMS256.txt') -OutFile $shaPath -UseBasicParsing -TimeoutSec 30; Invoke-WebRequest -Uri ($base + '/' + $ver + '/' + $file) -OutFile $zipPath -UseBasicParsing -TimeoutSec 180; $line = Get-Content -LiteralPath $shaPath | Where-Object { $_.Trim() -match ('\s' + [regex]::Escape($file) + '$') } | Select-Object -First 1; if (-not $line) { throw ('SHASUMS256.txt 中未找到 ' + $file) }; $expected = ($line -split '\s+')[0].ToLowerInvariant(); $actual = (Get-FileHash -LiteralPath $zipPath -Algorithm SHA256).Hash.ToLowerInvariant(); if ($actual -ne $expected) { throw ('SHA-256 校验失败: ' + $actual + ' != ' + $expected) }; Write-Host '[INFO] 校验通过，正在解压便携版运行时...'; $extDir = Join-Path $tmp 'extract'; Expand-Archive -LiteralPath $zipPath -DestinationPath $extDir -Force; $inner = Join-Path $extDir ('node-' + $ver + '-win-' + $env:NODE_ARCH); if (-not (Test-Path -LiteralPath (Join-Path $inner 'node.exe'))) { throw '解压包内缺少 node.exe' }; $dest = Join-Path $rt 'node'; if (Test-Path -LiteralPath $dest) { Remove-Item -LiteralPath $dest -Recurse -Force }; Move-Item -LiteralPath $inner -Destination $dest; Remove-Item -LiteralPath $tmp -Recurse -Force } catch { Write-Host ('[ERROR] Node.js 运行环境下载或构建失败: ' + $_.Exception.Message); Remove-Item -LiteralPath $tmp -Recurse -Force -ErrorAction SilentlyContinue; exit 1 }"
if errorlevel 1 exit /b 1

if not exist "%VAULT_ROOT%.runtime\node\node.exe" (
  echo [ERROR] 便携版 Node.js 部署后未找到 node.exe。
  exit /b 1
)

set "PATH=%VAULT_ROOT%.runtime\node;%PATH%"
for /f "delims=" %%V in ('node -v') do echo [INFO] 便携版 Node.js %%V 已就绪。
exit /b 0

:ensure_deps
if exist "%VAULT_ROOT%node_modules\.bin\next.cmd" (
  echo [INFO] 检测到已有依赖 ^(node_modules^)。
  exit /b 0
)

echo [INFO] 未检测到项目依赖，正在安装 npm 依赖...
if exist "%VAULT_ROOT%package-lock.json" (
  call npm ci
) else (
  call npm install
)
if errorlevel 1 (
  echo [ERROR] npm 依赖安装失败，请检查网络或镜像源设置。
  exit /b 1
)
exit /b 0

:ensure_build
if "%DO_REBUILD%"=="0" (
  if exist "%VAULT_ROOT%.next\BUILD_ID" (
    echo [INFO] 检测到已有构建产物 ^(.next^)，跳过构建直接启动。
    exit /b 0
  )
)

echo [INFO] 正在构建 Next.js 静态站点...
call npm run build
if errorlevel 1 (
  echo [ERROR] 项目构建失败，请查看上方报错信息。
  exit /b 1
)
exit /b 0

:check_port
"%PS_EXE%" -NoProfile -ExecutionPolicy Bypass -Command "try { $c = New-Object Net.Sockets.TcpClient; $ar = $c.BeginConnect('127.0.0.1', [int]$env:PORT, $null, $null); $ok = $ar.AsyncWaitHandle.WaitOne(250, $false); if ($ok -and $c.Connected) { $c.EndConnect($ar); $c.Close(); exit 1 }; $c.Close(); exit 0 } catch { exit 0 }"
if errorlevel 1 (
  echo [ERROR] 端口 %PORT% 已被占用，请关闭占用程序或先执行 set PORT=3001 后重试。
  exit /b 1
)
exit /b 0

:fail
echo.
echo [FAILED] 启动中止，请根据上方错误信息排查。
if "%PAUSE_ON_ERROR%"=="1" pause
exit /b 1
