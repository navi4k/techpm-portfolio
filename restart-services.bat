@echo off
setlocal

set "PROJECT_DIR=%~dp0"
set "HOST=127.0.0.1"
set "PORT=3020"
set "DEV_URL=http://%HOST%:%PORT%/"

echo.
echo ==========================================
echo   TechPM Portfolio Service Restart
echo ==========================================
echo Project: %PROJECT_DIR%
echo Target : %DEV_URL%
echo.

where npm >nul 2>nul
if errorlevel 1 (
  echo [ERROR] npm was not found in PATH.
  exit /b 1
)

echo [1/4] Checking for anything still listening on port %PORT%...
set "FOUND_PORT_PID="
for /f "tokens=5" %%P in ('netstat -ano ^| findstr /R /C:":%PORT% .*LISTENING"') do (
  set "FOUND_PORT_PID=1"
  echo Stopping PID %%P using port %PORT%...
  taskkill /PID %%P /F >nul 2>nul
)
if not defined FOUND_PORT_PID (
  echo No active listener found on port %PORT%.
)

echo.
echo [2/4] Starting portfolio dev server...
start "techpm-portfolio-dev" /min powershell -NoLogo -NoProfile -ExecutionPolicy Bypass -Command "Set-Location -LiteralPath '%PROJECT_DIR%'; npm run dev -- --host %HOST% --port %PORT%"

echo.
echo [3/4] Waiting for port %PORT% to open...
set "PORT_READY="
for /L %%I in (1,1,20) do (
  powershell -NoProfile -ExecutionPolicy Bypass -Command ^
    "try { if ((Test-NetConnection -ComputerName '%HOST%' -Port %PORT% -WarningAction SilentlyContinue).TcpTestSucceeded) { exit 0 } else { exit 1 } } catch { exit 1 }"
  if not errorlevel 1 (
    set "PORT_READY=1"
    goto :portready
  )
  timeout /t 1 /nobreak >nul
)

:portready

echo.
echo [4/4] Waiting for service health check...
set "READY="
for /L %%I in (1,1,20) do (
  powershell -NoProfile -ExecutionPolicy Bypass -Command ^
    "try { $r = Invoke-WebRequest -Uri '%DEV_URL%' -UseBasicParsing -TimeoutSec 2; if ($r.StatusCode -ge 200 -and $r.StatusCode -lt 500) { exit 0 } else { exit 1 } } catch { exit 1 }"
  if not errorlevel 1 (
    set "READY=1"
    goto :ready
  )
  timeout /t 1 /nobreak >nul
)

:ready
if defined READY (
  echo [OK] Portfolio dev server is responding at %DEV_URL%
) else (
  echo [WARN] Restart command was sent, but the health check did not confirm readiness yet.
  echo        You can still try opening %DEV_URL% in a browser in a few seconds.
)

echo.
echo Done.
exit /b 0
