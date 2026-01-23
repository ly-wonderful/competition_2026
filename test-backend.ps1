# Test Backend API
Write-Host "Testing Backend API..." -ForegroundColor Green

# Test health endpoint
Write-Host "`nTesting /api/health..." -ForegroundColor Yellow
try {
    $response = Invoke-RestMethod -Uri "http://localhost:3001/api/health" -Method GET
    Write-Host "✓ Health check successful" -ForegroundColor Green
    $response | ConvertTo-Json
} catch {
    Write-Host "✗ Health check failed: $_" -ForegroundColor Red
}

# Test participants list endpoint
Write-Host "`nTesting /api/entities/participant..." -ForegroundColor Yellow
try {
    $response = Invoke-RestMethod -Uri "http://localhost:3001/api/entities/participant" -Method GET
    Write-Host "✓ Participants list successful" -ForegroundColor Green
    Write-Host "Total participants: $($response.Count)" -ForegroundColor Cyan
} catch {
    Write-Host "✗ Participants list failed: $_" -ForegroundColor Red
}

Write-Host "`nBackend tests complete!" -ForegroundColor Green
