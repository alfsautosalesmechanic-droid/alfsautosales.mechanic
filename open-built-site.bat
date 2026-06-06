@echo off
cd /d "%~dp0site"
echo.
echo  Starting Alf's Auto website on http://localhost:5500
echo  Press Ctrl+C to stop.
echo.
start "" "http://localhost:5500"
python -m http.server 5500
