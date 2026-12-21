@echo off
setlocal
pushd "%~dp0" || exit /b 1
if exist StarWalk88.zip goto exists
if exist StarWalk88.zip.tmp goto exists
if not exist StarWalk88.zip.001 goto missing
if not exist StarWalk88.zip.002 goto missing
copy /b StarWalk88.zip.001+StarWalk88.zip.002 StarWalk88.zip.tmp || goto failed
powershell.exe -NoProfile -Command "if ((Get-FileHash -LiteralPath 'StarWalk88.zip.tmp' -Algorithm SHA256).Hash -ne '9afc41cb7aee3acc8dd473f922054d1d258f0b6b244bf229e1712066d55b557c') {exit 1}" || goto failed
ren StarWalk88.zip.tmp StarWalk88.zip || goto failed
echo Verified. Extract StarWalk88.zip and open StarWalk88\CGSCampus.exe.
popd
pause
exit /b 0
:exists
echo ZIP or temporary file exists. Move it away before retrying.
goto end
:missing
echo Place both .001 and .002 next to this script.
goto end
:failed
echo Merge or SHA-256 check failed. Check free space and downloads.
if exist StarWalk88.zip.tmp del StarWalk88.zip.tmp
:end
popd
pause
exit /b 1
