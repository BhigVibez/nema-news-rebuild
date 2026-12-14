$ErrorActionPreference = 'Stop'
$nodeBin = 'C:\Users\NEMA-DEPARTMENT\AppData\Local\Temp\opencode\tools\node-v20.18.1-win-x64'
$env:Path = "$nodeBin;$env:Path"
Set-Location 'C:\Users\NEMA-DEPARTMENT\Documents\Default Project\nema-news-rebuild\nema-news-mobile'
npm install --no-audit --no-fund
npx tsc --noEmit
