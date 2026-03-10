@echo off
echo ========================================
echo   CollegeCart - Vercel CLI Deployment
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

echo Step 2: Logging in to Vercel...
echo.
echo INSTRUCTIONS:
echo 1. Choose your login method (GitHub recommended)
echo 2. Use arrow keys to select, press Enter
echo 3. Complete authentication in browser
echo 4. Wait for "Success! Authentication complete"
echo.
echo Starting login process...
pause
vercel login
if %errorlevel% neq 0 (
    echo ❌ Login failed! Please try again.
    pause
    exit /b %errorlevel%
)

echo.
echo ✅ Login successful!
echo.

echo Step 3: Deploying to production...
echo.
echo INSTRUCTIONS:
echo 1. Set up and deploy? → Y
echo 2. Which scope? → Select your username
echo 3. Link to existing project? → N
echo 4. Project name? → collegecart-website (or press Enter)
echo 5. Code location? → Press Enter
echo.
echo Starting deployment...
pause
vercel --prod
if %errorlevel% neq 0 (
    echo ❌ Deployment failed!
    pause
    exit /b %errorlevel%
)

echo.
echo ========================================
echo   🎉 DEPLOYMENT SUCCESSFUL!
echo ========================================
echo.
echo Your CollegeCart website is now live!
echo.
echo Next steps:
echo 1. Visit your deployed site URL (shown above)
echo 2. Test all pages work correctly
echo 3. Set up Google Search Console
echo 4. Submit your sitemap
echo 5. Request indexing for key pages
echo.
echo See QUICK_START.md for detailed next steps
echo.
pause