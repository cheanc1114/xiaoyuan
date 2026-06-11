@echo off
set PATH=C:\Users\admin\nodejs\node-v26.3.0-win-x64;%PATH%
node node_modules\vite\bin\vite.js &
node node_modules\tsx\dist\cli.js watch api/server.ts