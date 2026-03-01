# Ayoub Accessories - Windows PowerShell Start Script
# This script will start both the backend and frontend servers

Write-Host "`n======================================" -ForegroundColor Cyan
Write-Host "  Ayoub Accessories - Quick Start" -ForegroundColor Cyan
Write-Host "======================================`n" -ForegroundColor Cyan

# Check if Node.js is installed
try {
    $nodeVersion = node --version
    Write-Host "✓ Node.js installed: $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "ERROR: Node.js is not installed!" -ForegroundColor Red
    Write-Host "Please download from: https://nodejs.org/" -ForegroundColor Yellow
    Read-Host "Press Enter to exit"
    exit
}

# Check backend dependencies
if (-Not (Test-Path "backend\node_modules")) {
    Write-Host "Installing backend dependencies..." -ForegroundColor Yellow
    Set-Location backend
    npm install
    Set-Location ..
    Write-Host "✓ Backend dependencies installed" -ForegroundColor Green
}

# Check frontend dependencies
if (-Not (Test-Path "frontend\node_modules")) {
    Write-Host "Installing frontend dependencies..." -ForegroundColor Yellow
    Set-Location frontend
    npm install
    Set-Location ..
    Write-Host "✓ Frontend dependencies installed" -ForegroundColor Green
}

# Check if .env file exists
if (-Not (Test-Path "backend\.env")) {
    Write-Host "`n⚠ WARNING: backend\.env file not found!" -ForegroundColor Yellow
    Write-Host "Please create it using backend\.env.example" -ForegroundColor Yellow
    Write-Host "Add your Gmail credentials to backend\.env`n" -ForegroundColor Yellow
}

Write-Host "`n======================================" -ForegroundColor Cyan
Write-Host "  Starting Servers" -ForegroundColor Cyan
Write-Host "======================================`n" -ForegroundColor Cyan

Write-Host "Starting backend on port 3000..." -ForegroundColor Green
Write-Host "Starting frontend on port 5173..." -ForegroundColor Green
Write-Host "`nOnce both servers are running, open:" -ForegroundColor Green
Write-Host "  http://localhost:5173" -ForegroundColor Cyan
Write-Host "`nPress CTRL+C in any window to stop servers`n" -ForegroundColor Yellow

# Start backend in a new window
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$((Get-Location).Path)\backend'; npm start" -WindowStyle Normal

# Wait a second for backend to start
Start-Sleep -Seconds 2

# Start frontend in a new window
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$((Get-Location).Path)\frontend'; npm run dev" -WindowStyle Normal

Write-Host "Both servers are starting in new windows..." -ForegroundColor Green
Write-Host "You can close this window once they're running." -ForegroundColor Yellow
