@echo off
echo ========================================
echo   AI Resume Builder - Demo Setup
echo ========================================
echo.

echo [1/4] Checking Ollama...
ollama --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Ollama is not installed!
    echo Please install from: https://ollama.ai/download
    pause
    exit /b 1
)
echo ✓ Ollama is installed

echo.
echo [2/4] Checking if Ollama model exists...
ollama list | findstr "llava:7b" >nul 2>&1
if %errorlevel% neq 0 (
    echo Model not found. Downloading llava:7b...
    ollama pull llava:7b
) else (
    echo ✓ Model llava:7b is ready
)

echo.
echo [3/4] Checking MongoDB connection...
echo Please ensure MongoDB is running or MongoDB Atlas is configured in .env.local

echo.
echo [4/4] Checking Node.js dependencies...
if not exist "node_modules\" (
    echo Installing dependencies...
    call npm install
) else (
    echo ✓ Dependencies are installed
)

echo.
echo ========================================
echo   Setup Complete!
echo ========================================
echo.
echo Next steps:
echo 1. Open Terminal 1 and run: ollama serve
echo 2. Open Terminal 2 and run: npm run dev
echo 3. Open browser: http://localhost:3000
echo.
echo For detailed demo guide, see: DEMO_GUIDE_URDU.md
echo.
pause

