@echo off
title AI Interview Platform Launcher
echo ===================================================
echo     Starting AI Interview Platform Stack...
echo ===================================================

cd /d "%~dp0"

echo [1/3] Ensuring MySQL is running on port 3306 (WSL Ubuntu)...
powershell -NoProfile -Command "if (-not (Test-NetConnection -ComputerName 127.0.0.1 -Port 3306 -InformationLevel Quiet)) { Start-Process wsl.exe -ArgumentList '-d','Ubuntu','-u','root','bash','-c','service mysql start && exec sleep infinity' -WindowStyle Hidden; for ($i=0; $i -lt 20; $i++) { if (Test-NetConnection -ComputerName 127.0.0.1 -Port 3306 -InformationLevel Quiet) { break }; Start-Sleep -Seconds 1 } }"

echo [2/3] Starting Backend Server (port 5001)...
cd backend
start "AI-Interview-Backend" /b node server.js

timeout /t 3 /nobreak >nul

echo [3/3] Opening Platform in Browser...
start "" "http://localhost:5001"

echo.
echo All services started! You can access the platform at:
echo   - App URL: http://localhost:5001
echo ===================================================
