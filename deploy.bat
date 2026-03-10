@echo off
echo ========================================
echo   CollegeCart Deployment Script
echo ========================================
echo.

echo Step 1: Building the project...
call npm run build
if %errorlevel% neq 0 (
    echo Build failed! Please fix errors and try again.
    pause
    exit /b %errorlevel%
)
echo Build successful!
echo.

echo Step 2: Deploying to Vercel...
set VERCEL_TOKEN=vcp_1Se2Q4ctOarghK5e3GuPk5iibGPmbd8mR91nVEzWtByGJWklbV3qLvqMvercel
vercel --prod --token=%VERCEL_TOKEN% --yes
if %errorlevel% neq 0 (
    echo Deployment failed!
    pause
    exit /b %errorlevel%
)
echo.

echo ========================================
echo   Deployment Complete!
echo ========================================
echo.
echo Next Steps:
echo 1. Visit your deployed site
echo 2. Verify all pages work correctly
echo 3. Go to Google Search Console
echo 4. Submit your sitemap
echo 5. Request indexing for key pages
echo.
echo See QUICK_START.md for detailed instructions
echo.
pause
