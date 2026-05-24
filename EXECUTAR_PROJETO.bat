@echo off
chcp 65001 > nul
cd /d "%~dp0"

echo ==========================================
echo  Lista de Exercicios TypeScript - ADS3B
echo ==========================================
echo.

if not exist "dist\index.js" (
    echo A pasta dist ou o arquivo dist\index.js nao foi encontrado.
    echo Tentando compilar o projeto automaticamente...
    echo.
    call npm install
    if errorlevel 1 (
        echo.
        echo Erro ao instalar as dependencias. Verifique se o Node.js esta instalado.
        pause
        exit /b 1
    )
    call npm run build
    if errorlevel 1 (
        echo.
        echo Erro ao compilar o projeto.
        pause
        exit /b 1
    )
)

node "dist\index.js"

echo.
echo Programa finalizado.
pause
