@echo off
setlocal enabledelayedexpansion
chcp 936 >nul
title AI 脚本面板 - 安装

set "SRC=%~dp0"
set "CEP=%APPDATA%\Adobe\CEP\extensions"
set "DST=%CEP%\jiaobenmax"

echo.
echo  ============================================
echo    AI 脚本面板  安装程序
echo  ============================================
echo.

if not exist "%SRC%CSXS\manifest.xml" (
    echo  [错误] 当前目录不是完整的 jiaobenmax 文件夹。
    echo         请确认 安装.bat 和 CSXS、jsx 等文件夹在同一层。
    echo.
    pause
    exit /b 1
)

set "NEWVER=未知"
if exist "%SRC%VERSION.txt" set /p NEWVER=<"%SRC%VERSION.txt"

echo  待安装版本: !NEWVER!
echo.

rem ---------- 检查 Illustrator ----------
tasklist /FI "IMAGENAME eq Illustrator.exe" 2>nul | find /I "Illustrator.exe" >nul
if not errorlevel 1 (
    echo  [提示] 检测到 Illustrator 正在运行。
    echo         CEP 会占用扩展目录里的文件，此时替换可能失败。
    echo         请完全退出 Illustrator（不是最小化）后重新运行本程序。
    echo.
    pause
    exit /b 1
)

if not exist "%CEP%" mkdir "%CEP%"

rem ---------- 清理旧名字的面板 ----------
for %%L in (com.workbuddy.aipanel jiaoben) do (
    if exist "%CEP%\%%L" (
        echo  [0/4] 发现旧版本目录 %%L，正在删除...
        rmdir /s /q "%CEP%\%%L"
        if exist "%CEP%\%%L" (
            echo  [错误] 旧目录 %%L 删除失败，请先关闭 Illustrator。
            pause
            exit /b 1
        )
    )
)

rem ---------- 检测旧版本 ----------
set "OLDVER="
if exist "%DST%" (
    if exist "%DST%\VERSION.txt" set /p OLDVER=<"%DST%\VERSION.txt"
    if not defined OLDVER set "OLDVER=更早的版本"

    echo  [1/4] 检测到已安装版本: !OLDVER!
    echo         正在卸载旧版本...
    rmdir /s /q "%DST%"
    if exist "%DST%" (
        echo.
        echo  [错误] 旧版本删除失败，文件可能被占用。
        echo         请关闭 Illustrator 后重试，或手动删除：
        echo         !DST!
        echo.
        pause
        exit /b 1
    )
    if "!OLDVER!"=="!NEWVER!" (
        echo         卸载完成（同版本重装）
    ) else (
        echo         卸载完成：!OLDVER! -^> !NEWVER!
    )
) else (
    echo  [1/4] 未检测到旧版本，全新安装
)

rem ---------- 复制 ----------
echo  [2/4] 复制文件...
mkdir "%DST%" 2>nul
xcopy "%SRC%CSXS" "%DST%\CSXS" /E /I /Y >nul
if errorlevel 1 goto :copyfail
xcopy "%SRC%css"  "%DST%\css"  /E /I /Y >nul
if errorlevel 1 goto :copyfail
xcopy "%SRC%js"   "%DST%\js"   /E /I /Y >nul
if errorlevel 1 goto :copyfail
xcopy "%SRC%jsx"  "%DST%\jsx"  /E /I /Y >nul
if errorlevel 1 goto :copyfail
copy /Y "%SRC%index.html"  "%DST%\index.html"  >nul
if errorlevel 1 goto :copyfail
copy /Y "%SRC%VERSION.txt" "%DST%\VERSION.txt" >nul
if errorlevel 1 goto :copyfail
goto :copyok

:copyfail
echo  [错误] 复制失败，请检查磁盘空间或权限。
echo.
pause
exit /b 1

:copyok

rem ---------- 注册表 ----------
echo  [3/4] 开启 CEP 调试模式...
for %%v in (8 9 10 11 12 13) do reg add "HKCU\Software\Adobe\CSXS.%%v" /v PlayerDebugMode /t REG_SZ /d 1 /f >nul 2>&1

rem ---------- 校验 ----------
echo  [4/4] 校验安装结果...
if not exist "%DST%\CSXS\manifest.xml" (
    echo  [错误] 校验失败：manifest.xml 缺失。
    echo.
    pause
    exit /b 1
)
if not exist "%DST%\jsx\_runner.jsx" (
    echo  [错误] 校验失败：调度器 _runner.jsx 缺失。
    echo.
    pause
    exit /b 1
)
if not exist "%DST%\index.html" (
    echo  [错误] 校验失败：index.html 缺失。
    echo.
    pause
    exit /b 1
)
if not exist "%DST%\js\main.js" (
    echo  [错误] 校验失败：js\main.js 缺失。
    echo.
    pause
    exit /b 1
)
if not exist "%DST%\css\style.css" (
    echo  [错误] 校验失败：css\style.css 缺失。
    echo.
    pause
    exit /b 1
)
set "CNT=0"
for %%f in ("%DST%\jsx\p*.jsx") do set /a CNT+=1
if !CNT! LSS 100 (
    echo  [错误] 校验失败：脚本数量异常（只有 !CNT! 个）。
    echo.
    pause
    exit /b 1
)

echo.
echo  ============================================
echo   安装完成   版本 !NEWVER!
echo   脚本数量   !CNT!
echo.
echo   位置: !DST!
echo.
echo   接下来:
echo     1. 启动 Illustrator
echo     2. 菜单  窗口 - 扩展功能 - AI 脚本面板
echo  ============================================
echo.
pause
