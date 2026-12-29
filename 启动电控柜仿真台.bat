@echo off
title PLC Cabinet 3D Simulator
cd /d "%~dp0"
set "NODE_EXE=node"
if exist "C:\Program Files\nodejs\node.exe" set "NODE_EXE=C:\Program Files\nodejs\node.exe"
if not exist "dist\index.html" (
  echo Building app for the first time...
  call npm run build
)
"%NODE_EXE%" "%~dp0start-app.mjs"
if errorlevel 1 (
  echo.
  echo Failed to start. Press any key to close.
  pause
)
