@echo off
rem Inicia el agente como administrador, para poder manejar ventanas de
rem programas abiertos como administrador. Pasarle --tailscale si corresponde.
net session >nul 2>&1
if not errorlevel 1 goto :admin
if "%~1"=="" goto :sinargs
powershell -NoProfile -Command "Start-Process -FilePath '%~f0' -ArgumentList '%*' -Verb RunAs"
exit /b
:sinargs
powershell -NoProfile -Command "Start-Process -FilePath '%~f0' -Verb RunAs"
exit /b
:admin
call "%~dp0iniciar.bat" %*
