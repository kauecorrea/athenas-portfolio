@echo off
echo =======================================================
echo Iniciando Athenas PMPA - Modo Demonstrativo (Portfolio)
echo =======================================================
echo.
echo Baixando dependencias e iniciando o backend (com banco em memoria)...
start "Backend (Athenas)" cmd /c "cd backend && npm install && npm run dev"

echo Baixando dependencias e iniciando o frontend...
start "Frontend (Athenas)" cmd /c "cd frontend && npm install && npm run dev"

echo.
echo Os servidores estao sendo iniciados em novas janelas!
echo O frontend estara disponivel em: http://localhost:5173
echo.
pause
