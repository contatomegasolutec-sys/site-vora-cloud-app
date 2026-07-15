@echo off

chcp 65001 >nul

setlocal enabledelayedexpansion

title Backup Maná Eletro - ZapList Tracker



:: --- CONFIGURAÇÕES DE CAMINHO ---

set "SEVENZIP=C:\Program Files\7-Zip\7z.exe"

set "ORIGEM=C:\Users\marci\Extenções\VORA CLOUD - APP\SITE VORA CLOUD APP"

set "DESTINO=C:\Users\marci\Extenções\YY SAVES - TUDO\SAVE - LAND PAGE VORA CLOUD APP"

set "NOME_TEMPORARIO=PROCESSO_DE_BACKUP.zip"

set "LISTA_IGNORAR=%temp%\ignore_list.txt"

:: --------------------------------



:: Criar arquivo de exclusão temporário para evitar erro de sintaxe

echo Extensoes de apoio> "%LISTA_IGNORAR%"



if not exist "%DESTINO%" mkdir "%DESTINO%"



cls

color 0B

echo ============================================================

echo           MONITOR DE COMPACTAÇÃO - MANÁ ELETRO

echo ============================================================

echo  ORIGEM:  %ORIGEM%

echo  DESTINO: %DESTINO%

echo  STATUS:  Usando lista de exclusão para evitar erros

echo ============================================================

echo.

pause



:: O parâmetro -x@"%LISTA_IGNORAR%" lê a pasta a ignorar de dentro do arquivo txt

:: Isso elimina o erro "Incorrect wildcard type marker"

"%SEVENZIP%" a -tzip "%DESTINO%\%NOME_TEMPORARIO%" "%ORIGEM%\*" -x@"%LISTA_IGNORAR%" -bb1



if %ERRORLEVEL% EQU 0 (

    color 0A

    echo.

    echo ============================================================

    echo [SUCESSO] Backup realizado com sucesso!

    echo ============================================================

) else (

    color 0C

    echo.

    echo [ERRO] Código: %ERRORLEVEL%. Verifique se o 7-Zip está em:

    echo %SEVENZIP%

    pause

    exit

)



:: Deletar arquivo temporário de lista

if exist "%LISTA_IGNORAR%" del "%LISTA_IGNORAR%"



echo.

set /p "NOVO_NOME=>>> Digite o NOME FINAL (ou ENTER para manter): "



if not "%NOVO_NOME%"=="" (

    set "NOVO_NOME=%NOVO_NOME:.zip=%"

    set "NOVO_NOME=!NOVO_NOME!.zip"

    ren "%DESTINO%\%NOME_TEMPORARIO%" "!NOVO_NOME!"

)



echo.

echo Processo concluído. Abrindo pasta...

start "" "%DESTINO%"

pause

