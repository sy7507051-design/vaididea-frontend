# start_dev_server.ps1
Write-Host "Starting local development server for Vaididea Frontend..." -ForegroundColor Green
Write-Host "This solves CORS issues and allows dynamic component loading." -ForegroundColor Yellow

# Start the python HTTP server in the background
Start-Process "python" -ArgumentList "-m http.server 8000" -NoNewWindow

# Wait 1 second for the server to spin up
Start-Sleep -Seconds 1

# Open the default browser
Start-Process "http://localhost:8000"

Write-Host "Server running at http://localhost:8000" -ForegroundColor Cyan
Write-Host "Press Ctrl+C to stop the server." -ForegroundColor Red
