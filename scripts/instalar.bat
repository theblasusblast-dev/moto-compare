@echo off
cd /d "%~dp0.."
set LOG=%~dp0setup-log.txt
echo Inicio %date% %time% > "%LOG%"
where node >> "%LOG%" 2>&1
if errorlevel 1 goto sinnode
echo Instalando dependencias, espera unos minutos...
node -v >> "%LOG%" 2>&1
call npm -v >> "%LOG%" 2>&1
echo === npm install === >> "%LOG%"
call npm install --no-audit --no-fund >> "%LOG%" 2>&1
echo === ng build === >> "%LOG%"
call npx ng build >> "%LOG%" 2>&1
echo === FIN === >> "%LOG%"
type "%LOG%"
echo.
echo Levantando servidor en http://localhost:4200 ...
call npx ng serve -o
pause
goto :eof
:sinnode
echo Node.js no esta en el PATH. Instala Node 22 LTS desde https://nodejs.org >> "%LOG%"
type "%LOG%"
pause
