@echo off
setlocal EnableExtensions
title Gestor de vacantes - Inicio
cd /d "%~dp0"

echo ============================================
echo   Gestor de Vacantes Aplicadas
echo ============================================
echo.

where npm.cmd >nul 2>nul
if errorlevel 1 (
  echo [ERROR] No se encontro npm. Instala Node.js 22.12 o superior.
  echo         https://nodejs.org
  pause
  exit /b 1
)

if not exist "backend\node_modules" (
  echo Instalando dependencias del backend...
  pushd "backend"
  call npm.cmd install
  if errorlevel 1 (
    echo [ERROR] Fallo la instalacion del backend.
    popd
    pause
    exit /b 1
  )
  popd
)

if not exist "frontend\node_modules" (
  echo Instalando dependencias del frontend...
  pushd "frontend"
  call npm.cmd install
  if errorlevel 1 (
    echo [ERROR] Fallo la instalacion del frontend.
    popd
    pause
    exit /b 1
  )
  popd
)

netstat -ano | findstr /C:":3000 " | findstr /C:"LISTENING" >nul
if errorlevel 1 (
  echo Iniciando backend en http://localhost:3000 ...
  start "Vacantes - Backend" /D "%~dp0backend" cmd /k "npm.cmd run start:dev"
) else (
  echo El backend ya esta corriendo en el puerto 3000.
)

netstat -ano | findstr /C:":5173 " | findstr /C:"LISTENING" >nul
if errorlevel 1 (
  echo Iniciando frontend en http://localhost:5173 ...
  start "Vacantes - Frontend" /D "%~dp0frontend" cmd /k "npm.cmd run dev -- --port 5173 --strictPort"
) else (
  echo El frontend ya esta corriendo en el puerto 5173.
)

echo.
echo Esperando a que el backend y la interfaz esten listos...
echo (el backend puede tardar unos segundos en arrancar)
powershell -NoProfile -ExecutionPolicy Bypass -Command "$api = 'http://localhost:3000/vacantes'; $web = 'http://localhost:5173'; $listo = $false; for ($i = 0; $i -lt 90; $i++) { $apiOk = $false; $webOk = $false; try { $apiOk = (Invoke-WebRequest -UseBasicParsing -Uri $api -TimeoutSec 2).StatusCode -eq 200 } catch {}; try { $webOk = (Invoke-WebRequest -UseBasicParsing -Uri $web -TimeoutSec 2).StatusCode -eq 200 } catch {}; if ($apiOk -and $webOk) { $listo = $true; break }; Start-Sleep -Seconds 1 }; if ($listo) { Start-Process $web; exit 0 } else { exit 1 }"

if errorlevel 1 (
  echo.
  echo [AVISO] La aplicacion no respondio a tiempo.
  echo         Revisa las ventanas "Vacantes - Backend" y "Vacantes - Frontend".
  pause
  exit /b 1
)

echo.
echo Listo. Abriendo http://localhost:5173 ...
exit /b 0
