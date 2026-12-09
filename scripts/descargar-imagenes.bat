@echo off
cd /d "%~dp0"
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0descargar-imagenes.ps1" > "%~dp0imagenes-log.txt" 2>&1
type "%~dp0imagenes-log.txt"
timeout /t 5
