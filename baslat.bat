@echo off
echo ========================================================
echo React Egitim Sitesi Baslatiliyor...
echo ========================================================
echo.

echo Bagimliliklar kontrol ediliyor...
call pnpm install

call pnpm --filter @workspace/react-egitim dev

pause
