# PowerShell script to copy web assets to the Android project asset folder

$scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$assetsDest = Join-Path $scriptDir "android\app\src\main\assets"

# Ensure the destination directory exists
if (-not (Test-Path $assetsDest)) {
    New-Item -ItemType Directory -Path $assetsDest -Force | Out-Null
    Write-Host "Created Android assets directory at: $assetsDest" -ForegroundColor Green
} else {
    # Clean the directory for a fresh copy
    Remove-Item -Path "$assetsDest\*" -Recurse -Force -ErrorAction SilentlyContinue
    Write-Host "Cleaned Android assets directory." -ForegroundColor Yellow
}

# Copy files
Copy-Item (Join-Path $scriptDir "index.html") $assetsDest -Force
Copy-Item (Join-Path $scriptDir "styles.css") $assetsDest -Force
Copy-Item (Join-Path $scriptDir "game.js") $assetsDest -Force

# Copy assets folder recursively
$sourceAssetsDir = Join-Path $scriptDir "assets"
$destAssetsDir = Join-Path $assetsDest "assets"

if (Test-Path $sourceAssetsDir) {
    Copy-Item $sourceAssetsDir -Destination $assetsDest -Recurse -Force
    Write-Host "Successfully copied web assets to Android project!" -ForegroundColor Green
} else {
    Write-Warning "Source 'assets' folder not found at: $sourceAssetsDir"
}
