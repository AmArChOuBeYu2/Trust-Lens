@echo off
title TrustLens Standalone Launcher
cd /d "%~dp0"

echo ========================================================
echo Starting TRUSTLENS Independent Background Service...
echo ========================================================

:: Clean up any existing instances
taskkill /f /im ngrok.exe >nul 2>&1
taskkill /f /im cloudflared.exe >nul 2>&1
for /f "tokens=5" %%a in ('netstat -aon ^| findstr :8787 ^| findstr LISTENING') do taskkill /f /pid %%a >nul 2>&1

:: Build latest frontend assets
echo Building latest frontend bundle...
call npm.cmd run build --prefix client

:: Start Full Stack Node server on port 8787
echo Starting Node server...
start "TrustLens Server" /min cmd.exe /k "node server\index.js"

:: Wait 3 seconds for server to bind
timeout /t 3 /nobreak >nul

:: Start Cloudflare Quick Tunnel (zero warning screen)
if exist "C:\Program Files (x86)\cloudflared\cloudflared.exe" (
    echo Starting Cloudflare Tunnel...
    start "TrustLens Cloudflare" /min cmd.exe /k ""C:\Program Files (x86)\cloudflared\cloudflared.exe" tunnel --url http://localhost:8787"
)

:: Start ngrok tunnel pointing directly to port 8787
echo Starting Ngrok Tunnel...
start "TrustLens Ngrok" /min cmd.exe /k "ngrok http 8787 --url https://elk-refund-fifty.ngrok-free.dev --log=stdout"

timeout /t 3 /nobreak >nul

echo.
echo ========================================================
echo  TRUSTLENS is now running independently of Antigravity!
echo.
echo  Ngrok URL:       https://elk-refund-fifty.ngrok-free.dev
echo  Local Server:    http://localhost:8787
echo.
echo  This link will stay online even when Antigravity is closed,
echo  as long as this laptop is turned on.
echo ========================================================
pause
