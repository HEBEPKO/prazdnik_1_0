# Первый запуск с тестированием в браузере
# Требуется: PostgreSQL, БД eventdb, Java 17, Node.js

$ErrorActionPreference = "Stop"
$root = $PSScriptRoot

Write-Host "=== Праздник-АРТ.by — запуск для тестирования ===" -ForegroundColor Cyan

# Загрузка .env для Telegram и других переменных
if (Test-Path "$root\.env") {
  Get-Content "$root\.env" -Encoding UTF8 | ForEach-Object {
    if ($_ -match '^\s*([^#][^=]+)=(.*)$') {
      $key = $matches[1].Trim()
      $val = $matches[2].Trim() -replace '^["'']|["'']$'
      [Environment]::SetEnvironmentVariable($key, $val, 'Process')
    }
  }
  Write-Host "Загружен .env (TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID и др.)" -ForegroundColor Gray
}

# Backend в отдельном окне
Write-Host "`n[1/3] Запуск backend (Spring Boot)..." -ForegroundColor Yellow
$backendProc = Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$root\backend'; mvn spring-boot:run '-Dspring-boot.run.profiles=local'" -PassThru

# Ждём готовности backend
Write-Host "Ожидание backend (до 90 сек)..." -ForegroundColor Gray
$maxWait = 90
$waited = 0
while ($waited -lt $maxWait) {
    try {
        $r = Invoke-WebRequest -Uri "http://localhost:8080/actuator/health" -UseBasicParsing -TimeoutSec 2 -ErrorAction SilentlyContinue
        if ($r.StatusCode -eq 200) { break }
    } catch {}
    Start-Sleep -Seconds 3
    $waited += 3
}
if ($waited -ge $maxWait) {
    Write-Host "Backend не запустился. Проверьте PostgreSQL и окно backend." -ForegroundColor Red
    $backendProc | Stop-Process -Force -ErrorAction SilentlyContinue
    exit 1
}
Write-Host "Backend готов: http://localhost:8080" -ForegroundColor Green

# Frontend
Write-Host "`n[2/3] Запуск frontend (Vite)..." -ForegroundColor Yellow
Set-Location $root\frontend
if (-not (Test-Path node_modules)) {
    Write-Host "Установка зависимостей npm..." -ForegroundColor Gray
    npm install
}
Write-Host "Frontend: http://localhost:5173" -ForegroundColor Green

# Открыть браузер
Write-Host "`n[3/3] Открываю браузер..." -ForegroundColor Yellow
Start-Sleep -Seconds 2
Start-Process "http://localhost:5173"

Write-Host "`n=== Запущен frontend (Ctrl+C — остановка только frontend) ===" -ForegroundColor Cyan
Write-Host "Админка: admin / admin123 | 2 тестовых мероприятия в списке" -ForegroundColor Gray
npm run dev
