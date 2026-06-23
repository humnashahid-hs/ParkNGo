@echo off
echo ===================================================
echo     ParkNGo Full-Stack Environment Setup
echo ===================================================
echo.

echo [1/4] Installing Backend Dependencies...
cd "node-backend"
call npm install
cd ..
echo Backend setup complete.
echo.

echo [2/4] Installing Frontend Dependencies...
cd "react-frontend"
call npm install
cd ..
echo Frontend setup complete.
echo.

echo [3/4] Copying CSS Styles to React...
copy /Y "frontend\src\index.css" "react-frontend\src\index.css"
echo Styles copied.
echo.

echo [4/4] Copying Assets to React Public Folder...
if not exist "react-frontend\public\assets" mkdir "react-frontend\public\assets"
xcopy /E /I /Y "frontend\assets" "react-frontend\public\assets"
echo Assets copied.
echo.

echo ===================================================
echo SETUP COMPLETE!
echo ===================================================
echo To start the backend: cd node-backend ^&^& npm run dev
echo To start the frontend: cd react-frontend ^&^& npm run dev
echo.
pause
