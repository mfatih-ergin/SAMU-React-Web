@echo off
echo ========================================================
echo React Egitim Sitesi Baslatiliyor...
echo ========================================================
echo.

echo Bagimliliklar kontrol ediliyor...
call pnpm install

echo.
echo Geliştirme sunucusu baslatiliyor (Tarayicida acmak icin localhost:5173 adresine gidebilirsiniz)...
echo Durdurmak icin CTRL+C tuslarina basabilirsiniz.
echo.

call pnpm --filter @workspace/react-egitim dev

pause
