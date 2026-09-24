@echo off
title Smile Kids Grade 4 Math - Live Server & Cloudflare Tunnel Runner
echo ======================================================================
echo   Smile Kids • Grade 4 Math (El Moasser & Selah El Telmeez 2027)
echo   Live Server & Keepalive Cloudflare Tunnel
echo ======================================================================
echo.

:: 1. Start Python Server in background if not already running
tasklist /FI "IMAGENAME eq python.exe" 2>NUL | find /I /N "python.exe">NUL
if "%ERRORLEVEL%"=="0" (
    echo [OK] Python server is already running.
) else (
    echo [*] Starting Python production security server on port 8000...
    start /B python server.py 8000
    timeout /t 2 >nul
)

:: 2. Launch Cloudflare Tunnel
echo [*] Launching Cloudflare Tunnel...
echo.
echo Tunnel will automatically reconnect if interrupted.
echo Press Ctrl+C in this window to stop the tunnel.
echo.

:LOOP
.\cloudflared.exe tunnel --url http://127.0.0.1:8000
echo [*] Tunnel stopped or disconnected. Reconnecting in 3 seconds...
timeout /t 3 >nul
goto LOOP
