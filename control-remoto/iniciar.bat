@echo off
setlocal
cd /d "%~dp0"
title Control remoto

set "PY=py -3"
%PY% --version >nul 2>nul
if errorlevel 1 set "PY=python"
%PY% --version >nul 2>nul
if errorlevel 1 goto :sinpython

if exist ".venv\instalado2" goto :correr
echo Preparando todo por primera vez, puede tardar un par de minutos...
if not exist ".venv\Scripts\python.exe" %PY% -m venv .venv
if errorlevel 1 goto :error
".venv\Scripts\python.exe" -m pip install --disable-pip-version-check -q -r requirements.txt
if errorlevel 1 goto :error
".venv\Scripts\python.exe" -m pip install --disable-pip-version-check -q -r requirements-video.txt
if errorlevel 1 echo Aviso: no se pudo instalar el modulo de video. Va a funcionar con imagenes fijas.
".venv\Scripts\python.exe" -m pip install --disable-pip-version-check -q -r requirements-windows.txt
if errorlevel 1 echo Aviso: captura acelerada (DXGI) no disponible. Va a usar captura normal.
echo ok> ".venv\instalado2"

:correr
".venv\Scripts\python.exe" agente.py %*
pause
exit /b 0

:sinpython
echo No se encontro Python en esta PC.
echo Instalalo desde https://www.python.org/downloads/ marcando la casilla "Add python.exe to PATH"
echo y despues volve a abrir este archivo.
pause
exit /b 1

:error
echo.
echo Hubo un error durante la instalacion. Revisa la conexion a internet y volve a intentar.
pause
exit /b 1
