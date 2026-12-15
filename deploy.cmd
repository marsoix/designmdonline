@echo off
REM Rebuilds the site and deploys dist/ to Cloudflare Pages.
REM First run: wrangler opens the browser so you can log in to Cloudflare.
REM If your Pages project has a different name, change designmdweb below.
setlocal
cd /d "%~dp0"

echo Building...
node scripts\build.mjs
if errorlevel 1 goto :error

echo.
echo Deploying dist\ to Cloudflare Pages...
npx.cmd wrangler pages deploy dist --project-name designmdweb
if errorlevel 1 goto :error

echo.
echo Done. Check https://design-md.online
goto :eof

:error
echo.
echo Something failed. Read the message above.
exit /b 1
