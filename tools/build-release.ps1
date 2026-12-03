$ErrorActionPreference = "Stop"

$repositoryRoot = Split-Path -Parent $PSScriptRoot
$skillDirectory = Join-Path $repositoryRoot "skills\show-it-once"
$distributionDirectory = Join-Path $repositoryRoot "dist"
$archivePath = Join-Path $distributionDirectory "show-it-once.zip"
$pythonCacheDirectory = Join-Path $skillDirectory "scripts\__pycache__"

if (-not (Test-Path -LiteralPath $skillDirectory -PathType Container)) {
    throw "Pasta da skill nao encontrada: $skillDirectory"
}

New-Item -ItemType Directory -Path $distributionDirectory -Force | Out-Null
if (Test-Path -LiteralPath $pythonCacheDirectory -PathType Container) {
    Remove-Item -LiteralPath $pythonCacheDirectory -Recurse -Force
}
Compress-Archive -LiteralPath $skillDirectory -DestinationPath $archivePath -Force
Write-Output "ZIP pronto para anexar a Release: $archivePath"