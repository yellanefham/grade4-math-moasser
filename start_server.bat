@echo off
title El Moasser Math Grade 4 Platform
echo ========================================================
echo   El Moasser Math - Grade 4 (Term 1 2027) Platform
echo   Teacher Submission Target: nabila.fakhry@gmail.com
echo ========================================================
echo.
echo Starting local web server at http://localhost:8000 ...
echo Press Ctrl+C in this window to stop the server.
echo.
start http://localhost:8000
python -m http.server 8000
pause
