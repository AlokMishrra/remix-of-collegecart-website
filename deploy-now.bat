@echo off
echo ========================================
echo   CollegeCart - Deploy Now!
echo ========================================
echo.

echo Step 1: Building project...
call npm run build
if %errorlevel% neq 0 (
    echo ❌ Build failed! Please fix errors.
    pause
    exit /b %errorlevel%
)
echo ✅ Build successful!
echo.

echo Step 2: Attempting deployment...
echo.
echo Method 1: Using Vercel CLI
vercel --prod --yes
if %errorlevel% equ 0 (
    echo ✅ Deployment successful!
    goto :success
)

echo.
echo Method 1 failed. Trying alternative...
echo.

echo Method 2: Login first, then deploy
vercel login
if %errorlevel% equ 0 (
    vercel --prod
    if %errorlevel% equ 0 (
        echo ✅ Deployment successful!
        goto :success
    )
)

echo.
echo ❌ Automatic deployment failed.
echo.
echo Manual deployment options:
echo.
echo Option A: Drag & Drop
echo 1. Go to https://vercel.com/new
echo 2. Drag the 'dist' folder to the page
echo 3. Click Deploy
echo.
echo Option B: GitHub Integration
echo 1. Push code to GitHub
echo 2. Connect GitHub to Vercel
echo 3. Auto-deploy
echo.
echo Your 'dist' folder is ready for deployment!
goto :end

:success
echo.
echo ========================================
echo   🎉 DEPLOYMENT SUCCESSFUL!
echo ========================================
echo.
echo Next steps:
echo 1. Visit your deployed site
echo 2. Test all pages work correctly
echo 3. Go to Google Search Console
echo 4. Add your domain and verify
echo 5. Submit sitemap.xml
echo 6. Request indexing for key pages
echo.
echo See QUICK_START.md for detailed next steps
echo.

:end
pause