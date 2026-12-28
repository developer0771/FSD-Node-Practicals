@echo off
setlocal
cd /d "%~dp0"
where node >nul 2>&1
if errorlevel 1 (
  echo Install Node.js with npm, then run this file again.
  pause
  exit /b 1
)
where code >nul 2>&1
if not errorlevel 1 call code --reuse-window "express-fs\server.js" "express-fs\index.html" "graphql-api\server.js" "graphql-api\index.html"
if not exist "node_modules\.package-lock.json" (
  call npm ci --no-fund --no-audit
  if errorlevel 1 (
    pause
    exit /b 1
  )
)
echo Press Ctrl+C to stop both servers.
node start.js
if errorlevel 1 pause
