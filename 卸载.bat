@echo off
setlocal enabledelayedexpansion
chcp 936 >nul
title AI 脚本面板 - 卸载

set "DST=%APPDATA%\Adobe\CEP\extensions\jiaobenmax"

echo.
if not exist "%DST%" (
    echo  没找到已安装的面板，可能已经卸载过了。
    echo.
    pause
    exit /b 0
)

set "VER=未知"
if exist "%DST%\VERSION.txt" set /p VER=<"%DST%\VERSION.txt"

echo  已安装版本: !VER!
echo  安装位置:   !DST!
echo.
set /p OK=确认卸载? (Y/N):
if /i not "!OK!"=="Y" (
    echo  已取消。
    pause
    exit /b 0
)

rmdir /s /q "%DST%"
if exist "%DST%" (
    echo.
    echo  [错误] 删除失败，文件可能被 Illustrator 占用。
    echo         请完全退出 Illustrator 后重试。
    echo.
    pause
    exit /b 1
)

echo.
echo  已卸载。重启 Illustrator 生效。
echo.
pause
