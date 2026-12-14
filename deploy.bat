@echo off
REM CareerAI Deployment Script for Windows
REM This script automates the deployment process

echo ================================
echo CareerAI Deployment Script
echo ================================
echo.

REM Check if node is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo Error: Node.js is not installed. Please install Node.js 18+ first.
    exit /b 1
)

echo Node.js is installed
node --version

REM Check if pnpm is installed
where pnpm >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo pnpm is not installed. Installing pnpm...
    npm install -g pnpm
    if %ERRORLEVEL% NEQ 0 (
        echo Error: Failed to install pnpm
        exit /b 1
    )
    echo pnpm installed successfully
) else (
    echo pnpm is installed
    pnpm --version
)

echo.
echo Step 1: Installing dependencies...
call pnpm install

if %ERRORLEVEL% NEQ 0 (
    echo Error: Failed to install dependencies
    exit /b 1
)

echo Dependencies installed successfully
echo.

echo Step 2: Building production bundle...
call pnpm build

if %ERRORLEVEL% NEQ 0 (
    echo Error: Build failed. Please check the errors above.
    exit /b 1
)

echo Build completed successfully
echo.

echo ================================
echo Build completed successfully!
echo ================================
echo.

echo Choose deployment platform:
echo 1) Vercel (Recommended)
echo 2) Netlify
echo 3) Skip deployment (just build)
echo.
set /p choice="Enter choice (1-3): "

if "%choice%"=="1" (
    echo Deploying to Vercel...
    where vercel >nul 2>nul
    if %ERRORLEVEL% NEQ 0 (
        echo Vercel CLI not found. Installing...
        call npm install -g vercel
    )
    echo.
    echo Running Vercel deployment...
    call vercel --prod
    if %ERRORLEVEL% EQU 0 (
        echo Deployed to Vercel successfully!
    ) else (
        echo Vercel deployment failed
    )
) else if "%choice%"=="2" (
    echo Deploying to Netlify...
    where netlify >nul 2>nul
    if %ERRORLEVEL% NEQ 0 (
        echo Netlify CLI not found. Installing...
        call npm install -g netlify-cli
    )
    echo.
    echo Running Netlify deployment...
    call netlify deploy --prod --dir=dist
    if %ERRORLEVEL% EQU 0 (
        echo Deployed to Netlify successfully!
    ) else (
        echo Netlify deployment failed
    )
) else if "%choice%"=="3" (
    echo Skipping deployment.
    echo.
    echo To deploy manually:
    echo   - Vercel: npx vercel --prod
    echo   - Netlify: npx netlify-cli deploy --prod --dir=dist
    echo   - Manual: Upload contents of dist\ folder
) else (
    echo Invalid choice. Skipping deployment.
)

echo.
echo ================================
echo Next Steps:
echo ================================
echo 1. Test your deployed site
echo 2. Check all routes work
echo 3. Verify mobile responsiveness
echo 4. Test forms and interactions
echo 5. Monitor analytics (if configured)
echo.
echo Deployment script completed!
echo.

pause
