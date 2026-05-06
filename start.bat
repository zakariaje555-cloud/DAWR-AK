@echo off
echo ========================================
echo    تثبيت وتشغيل مشروع دورك
echo ========================================
echo.

cd /d C:\Users\userr\projects\dawrak

echo [1/3] حذف node_modules القديمة...
if exist node_modules rmdir /s /q node_modules
if exist package-lock.json del package-lock.json

echo [2/3] تثبيت الحزم...
call npm install

echo [3/3] تشغيل السيرفر...
echo.
echo ==============================
echo  افتح المتصفح على: http://localhost:3000
echo ==============================
echo.
call npm run dev

pause
