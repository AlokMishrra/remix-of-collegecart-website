@echo off
echo ========================================
echo   CollegeCart - Simple Deployment
echo ========================================
echo.

echo Building the project...
call npm run build
if %errorlevel% neq 0 (
    echo Build failed! Check errors above.
    pause
    exit /b %errorlevel%
)

echo.
echo ✅ Build successful!
echo.
echo Next steps:
echo 1. Go to https://vercel.com/new
echo 2. Drag and drop the 'dist' folder that was just created
echo 3. Click Deploy
echo.
echo OR
echo.
echo 1. Run: vercel login
echo 2. Run: vercel --prod
echo.
echo Your 'dist' folder is ready for deployment!
echo.
pause