@echo off
echo ========================================
echo   CollegeCart - OAuth 2.0 Deployment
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

echo Step 2: OAuth 2.0 Device Flow Login
echo.
echo 🔐 NEW SECURE LOGIN PROCESS:
echo.
echo 1. Choose your login method (GitHub recommended)
echo 2. You'll get a URL and code like:
echo    URL: https://vercel.com/login/device
echo    Code: ABCD-EFGH
echo.
echo 3. Open the URL in your browser
echo 4. Enter the code shown in terminal
echo 5. Sign in and authorize Vercel CLI
echo 6. Return to this terminal
echo.
echo Starting OAuth login...
echo.
pause

vercel login
if %errorlevel% neq 0 (
    echo ❌ Login failed! Please try again.
    echo.
    echo Troubleshooting:
    echo - Make sure you entered the correct code
    echo - Check you're signed into the right account
    echo - Code expires in a few minutes, get a new one
    echo.
    pause
    exit /b %errorlevel%
)

echo.
echo ✅ Login successful!
echo.

echo Step 3: Deploying to production...
echo.
echo DEPLOYMENT QUESTIONS:
echo 1. Set up and deploy? → Y
echo 2. Which scope? → Select your username
echo 3. Link to existing project? → N
echo 4. Project name? → collegecart-website
echo 5. Code location? → Press Enter
echo.
echo Starting deployment...
pause

vercel --prod
if %errorlevel% neq 0 (
    echo ❌ Deployment failed!
    echo.
    echo Try the drag & drop method:
    echo 1. Go to https://vercel.com/new
    echo 2. Drag the 'dist' folder
    echo 3. Click Deploy
    echo.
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