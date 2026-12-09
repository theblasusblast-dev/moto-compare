@echo off
REM Levanta MotoCompare en http://localhost:4200 (Ctrl+C para detener)
cd /d "%~dp0.."
call npx ng serve -o
pause
