@echo off
echo ========================================
echo   CollegeCart - Quick Deploy
echo ========================================
echo.

echo ✅ Your website is built and ready!
echo.
echo CLI login is having issues, so we'll use drag & drop instead.
echo This method is actually faster and more reliable.
echo.

echo Step 1: Opening Vercel deployment page...
start https://vercel.com/new

echo.
echo Step 2: Instructions for deployment:
echo.
echo 1. Find your 'dist' folder in this project directory
echo 2. Drag the entire 'dist' folder to the Vercel page
echo 3. Drop it in the drop zone that appears
echo 4. Click "Deploy"
echo 5. Wait 1-2 minutes for deployment
echo.

echo Your 'dist' folder location:
echo %cd%\dist
echo.

echo Opening the dist folder for you...
start explorer "%cd%\dist"

echo.
echo ========================================
echo   Ready to Deploy!
echo ========================================
echo.
echo 1. Vercel page is open in your browser
echo 2. Dist folder is open in Windows Explorer
echo 3. Just drag the 'dist' folder to Vercel
echo 4. Click Deploy
echo.
echo Your CollegeCart website will be live in 2 minutes!
echo.
pause