# Deploy to Vercel Script
Write-Host "Deploying to Vercel..." -ForegroundColor Green

# Build the project first
Write-Host "`nBuilding project..." -ForegroundColor Yellow
npm run build

if ($LASTEXITCODE -eq 0) {
    Write-Host "`nBuild successful! Deploying to Vercel..." -ForegroundColor Green
    vercel --prod --yes
} else {
    Write-Host "`nBuild failed! Please fix errors before deploying." -ForegroundColor Red
    exit 1
}
