@echo off
echo ========================================
echo   Vercel Login Helper
echo ========================================
echo.

echo Step 1: Starting Vercel login...
echo.
echo IMPORTANT: When you see a URL like:
echo https://vercel.com/api/registration/login-with-github...
echo.
echo 1. COPY the entire URL from your terminal
echo 2. PASTE it into your browser
echo 3. Sign in with GitHub
echo 4. Authorize Vercel CLI
echo 5. Wait for "Success!" message
echo.
echo Starting login process...
pause

start cmd /k "cd /d %cd% && vercel login"

echo.
echo A new terminal window opened with vercel login.
echo Follow the instructions above to complete authentication.
echo.
echo After successful login, come back here and press any key to deploy...
pause

echo.
echo Step 2: Deploying to production...
echo.
vercel --prod
if %errorlevel% neq 0 (
    echo ❌ Deployment failed!
    echo.
    echo Alternative: Use drag & drop method
    echo 1. Go to https://vercel.com/new
    echo 2. Drag the 'dist' folder
    echo 3. Click Deploy
    echo.
    pause
    exit /b %errorlevel%
)

echo.
echo ========================================
echo   🎉 SUCCESS!
echo ========================================
echo.
echo Your CollegeCart website is now live!
echo Check the URL shown above.
echo.
pause