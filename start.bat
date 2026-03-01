@echo off
echo.
echo ======================================
echo  Ayoub Accessories - Quick Start
echo ======================================
echo.

REM Check if Node.js is installed
node --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Node.js is not installed!
    echo Please download and install from: https://nodejs.org/
    pause
    exit /b 1
)

echo ✓ Node.js is installed
echo.

REM Check if backend dependencies are installed
if not exist "backend\node_modules" (
    echo Installing backend dependencies...
    cd backend
    call npm install
    cd ..
    echo ✓ Backend dependencies installed
    echo.
)

REM Check if frontend dependencies are installed
if not exist "frontend\node_modules" (
    echo Installing frontend dependencies...
    cd frontend
    call npm install
    cd ..
    echo ✓ Frontend dependencies installed
    echo.
)

REM Check if .env file exists
if not exist "backend\.env" (
    echo.
    echo ⚠ WARNING: backend\.env file not found!
    echo Please create it using backend\.env.example
    echo Add your Gmail credentials to backend\.env
    echo.
)

echo.
echo ======================================
echo  Starting Servers
echo ======================================
echo.
echo Starting backend on port 3000...
echo Starting frontend on port 5173...
echo.
echo Once both servers are running, open:
echo   http://localhost:5173
echo.
echo Press CTRL+C to stop all servers
echo.

REM Start backend in a new window
start "Ayoub Accessories - Backend" /D backend cmd /k npm start

REM Wait a second for backend to start
timeout /t 2 /nobreak

REM Start frontend in a new window
start "Ayoub Accessories - Frontend" /D frontend cmd /k npm run dev

echo.
echo Both servers are starting in new windows...
echo Waiting for you to close them when done!
