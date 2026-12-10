@echo off
setlocal EnableExtensions
title Gestor de vacantes - Detener
cd /d "%~dp0"

echo Deteniendo los servidores del proyecto...
echo.

powershell -NoProfile -ExecutionPolicy Bypass -Command "$ventanas = Get-CimInstance Win32_Process | Where-Object { $_.Name -eq 'cmd.exe' -and ($_.CommandLine -like '*npm.cmd run start:dev*' -or $_.CommandLine -like '*npm.cmd run dev -- --port 5173*') }; $puertos = @(); foreach ($puerto in 3000, 5173) { $puertos += (Get-NetTCPConnection -LocalPort $puerto -State Listen -ErrorAction SilentlyContinue).OwningProcess }; $puertos = @($puertos | Where-Object { $_ } | Sort-Object -Unique); foreach ($proceso in $ventanas) { taskkill.exe /PID $proceso.ProcessId /T /F >$null 2>&1 }; foreach ($proceso in $puertos) { taskkill.exe /PID $proceso /T /F >$null 2>&1 }; if (@($ventanas).Count -gt 0 -or $puertos.Count -gt 0) { Write-Host 'Servidores detenidos.' } else { Write-Host 'No habia servidores del proyecto corriendo.' }"

if errorlevel 1 (
  echo [AVISO] No se pudo detener algun proceso. Revisa el administrador de tareas.
  pause
)

ping -n 3 127.0.0.1 >nul
exit /b 0
