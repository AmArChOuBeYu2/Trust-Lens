@echo off
title Stop TrustLens
echo Stopping TRUSTLENS background processes and tunnels...

taskkill /f /im ngrok.exe >nul 2>&1
taskkill /f /im cloudflared.exe >nul 2>&1

for /f "tokens=5" %%a in ('netstat -aon ^| findstr :8787 ^| findstr LISTENING') do (
    taskkill /f /pid %%a >nul 2>&1
)

echo Done. TRUSTLENS is stopped.
timeout /t 2 >nul
