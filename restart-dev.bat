@echo off
setlocal EnableExtensions EnableDelayedExpansion

rem ============================================
rem effiPM local dev reset + restart
rem ============================================

set "ROOT_DIR=%~dp0"
if "%ROOT_DIR:~-1%"=="\" set "ROOT_DIR=%ROOT_DIR:~0,-1%"

set "FRONTEND_NAME=effipm-website"
set "FRONTEND_DIR=%ROOT_DIR%"
set "FRONTEND_PORT=3010"
set "FRONTEND_COMMAND=npm run dev -- --port %FRONTEND_PORT%"

rem --------------------------------------------
rem Optional backend settings
rem Set BACKEND_ENABLED=1 and update the values
rem below when you want this file to restart
rem your backend as well.
rem --------------------------------------------
set "BACKEND_ENABLED=0"
set "BACKEND_NAME=backend"
set "BACKEND_DIR=C:\path\to\backend"
set "BACKEND_PORT=8000"
set "BACKEND_COMMAND=npm run dev"

echo.
echo ============================================
echo Restarting local development servers
echo ============================================
echo.

call :kill_port "%FRONTEND_PORT%" "%FRONTEND_NAME%"
if /I "%BACKEND_ENABLED%"=="1" call :kill_port "%BACKEND_PORT%" "%BACKEND_NAME%"

call :clean_frontend

call :start_server "%FRONTEND_NAME%" "%FRONTEND_DIR%" "%FRONTEND_COMMAND%"
if /I "%BACKEND_ENABLED%"=="1" call :start_server "%BACKEND_NAME%" "%BACKEND_DIR%" "%BACKEND_COMMAND%"

echo.
echo Done.
echo Frontend: http://localhost:%FRONTEND_PORT%
if /I "%BACKEND_ENABLED%"=="1" echo Backend port: %BACKEND_PORT%
echo.
pause
exit /b 0

:kill_port
set "PORT=%~1"
set "LABEL=%~2"
set "FOUND_PID="

echo Checking %LABEL% on port %PORT%...
for /f "tokens=5" %%P in ('netstat -ano ^| findstr /R /C:":%PORT% .*LISTENING"') do (
  set "FOUND_PID=%%P"
)

if not defined FOUND_PID (
  echo No running process found on port %PORT%.
  goto :eof
)

echo Killing PID !FOUND_PID! for %LABEL%...
taskkill /PID !FOUND_PID! /T /F >nul 2>&1
if errorlevel 1 (
  echo Warning: unable to kill PID !FOUND_PID!.
) else (
  echo Port %PORT% cleared.
)
goto :eof

:clean_frontend
if not exist "%FRONTEND_DIR%\.next" (
  echo No .next directory to clean.
  goto :eof
)

echo Removing stale .next cache...
rmdir /S /Q "%FRONTEND_DIR%\.next"
if exist "%FRONTEND_DIR%\.next" (
  echo Warning: .next could not be fully removed.
) else (
  echo .next removed.
)
goto :eof

:start_server
set "LABEL=%~1"
set "DIR=%~2"
set "CMD=%~3"

if not exist "%DIR%" (
  echo Warning: %LABEL% directory not found: %DIR%
  goto :eof
)

echo Starting %LABEL%...
start "%LABEL%" cmd /k "cd /d ""%DIR%"" && %CMD%"
goto :eof
