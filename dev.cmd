@echo off
REM Starts the Vite dev server even if Node isn't on PATH.
set "PATH=C:\Program Files\nodejs;%PATH%"
cd /d "%~dp0"
if not exist node_modules (
  echo Installing dependencies...
  call npm install
)
echo Starting dev server at http://localhost:5173/ ...
call npm run dev
