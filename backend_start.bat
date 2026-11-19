@echo off
chcp 65001 >nul
echo ============================================
echo  高网-张钧健全栈开发 后端启动
echo  学号: 24001010331
echo  端口: 8331
echo ============================================
cd /d "%~dp0backend"
if not exist node_modules (
    echo [提示] 未检测到 node_modules，正在安装依赖...
    call npm.cmd install
)
echo [启动] node app.js
node app.js
pause
