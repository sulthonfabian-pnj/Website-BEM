# =============================================================================
# scripts/prepare-infinityfree.ps1
# Menyiapkan folder dist-infinityfree/ yang siap diupload ke /htdocs.
#
# Pemakaian:
#   powershell -ExecutionPolicy Bypass -File .\scripts\prepare-infinityfree.ps1 -CheckOnly
#   powershell -ExecutionPolicy Bypass -File .\scripts\prepare-infinityfree.ps1 -Force
#
# Penting:
#   - Jalankan `npm run build` sebelum script ini.
#   - Jalankan `composer install --no-dev --optimize-autoloader` pada salinan
#     proyek produksi (bukan proyek development) agar vendor bebas paket dev.
# =============================================================================

[CmdletBinding()]
param(
    [string]$OutputDir = "dist-infinityfree",
    [switch]$Force,
    [switch]$CheckOnly
)

$ErrorActionPreference = "Stop"
$ProjectRoot = (Resolve-Path (Join-Path $PSScriptRoot "..")).Path
Set-Location $ProjectRoot

function Write-Section([string]$Text) {
    Write-Host "`n== $Text ==" -ForegroundColor Cyan
}

function Format-Bytes([long]$Bytes) {
    if ($Bytes -ge 1MB) {
        return ("{0:N1} MB" -f ($Bytes / 1MB))
    }
    if ($Bytes -ge 1KB) {
        return ("{0:N1} KB" -f ($Bytes / 1KB))
    }
    return "$Bytes B"
}

function Copy-Tree([string]$Source, [string]$Destination) {
    if (-not (Test-Path -LiteralPath $Source)) {
        return
    }

    New-Item -ItemType Directory -Path $Destination -Force | Out-Null

    Get-ChildItem -LiteralPath $Source -Force | ForEach-Object {
        $target = [IO.Path]::Combine($Destination, $_.Name)

        if ($_.PSIsContainer) {
            Copy-Tree -Source $_.FullName -Destination $target
        }
        else {
            Copy-Item -LiteralPath $_.FullName -Destination $target -Force
        }
    }
}

Write-Host "Project root: $ProjectRoot" -ForegroundColor DarkGray

# -----------------------------------------------------------------------------
# 1. Validasi ukuran hasil build Vite
# -----------------------------------------------------------------------------
Write-Section "1. Validasi public/build/assets"
$assetsDir = [IO.Path]::Combine($ProjectRoot, "public\build\assets")

if (-not (Test-Path -LiteralPath $assetsDir)) {
    throw "Folder public/build/assets tidak ditemukan. Jalankan 'npm run build' terlebih dahulu."
}

$assetFiles = @(Get-ChildItem -LiteralPath $assetsDir -File -Recurse -Force)
$jsAssets = @($assetFiles | Where-Object { $_.Extension -eq ".js" })
$tooLargeAssets = @(
    $jsAssets |
        Where-Object { $_.Length -gt 900KB } |
        Sort-Object Length -Descending
)

if ($tooLargeAssets.Count -gt 0) {
    Write-Host "File JavaScript build yang melebihi 900 KB:" -ForegroundColor Red
    $tooLargeAssets | ForEach-Object {
        Write-Host ("  {0,10}  {1}" -f (Format-Bytes $_.Length), $_.FullName.Substring($ProjectRoot.Length + 1))
    }
    throw "Build gagal validasi. Pecah bundle Vite sebelum packaging."
}

$oversizedAssets = @(
    $assetFiles |
        Where-Object { $_.Length -gt 9.5MB } |
        Sort-Object Length -Descending
)

if ($oversizedAssets.Count -gt 0) {
    Write-Host "File build yang melebihi 9.5 MB:" -ForegroundColor Red
    $oversizedAssets | ForEach-Object {
        Write-Host ("  {0,10}  {1}" -f (Format-Bytes $_.Length), $_.FullName.Substring($ProjectRoot.Length + 1))
    }
    throw "Build gagal validasi. Kompres file build sebelum packaging."
}

$largestJs = ($jsAssets | Measure-Object Length -Maximum).Maximum
$largestAsset = ($assetFiles | Measure-Object Length -Maximum).Maximum
Write-Host ("OK: {0} file build ({1} JS), JS terbesar {2}, file terbesar {3}" -f $assetFiles.Count, $jsAssets.Count, (Format-Bytes $largestJs), (Format-Bytes $largestAsset)) -ForegroundColor Green

# -----------------------------------------------------------------------------
# 2. Preflight vendor & PDF besar
# -----------------------------------------------------------------------------
Write-Section "2. Preflight vendor & dokumen besar"

$devVendorPaths = @(
    "vendor\fakerphp",
    "vendor\laravel\pint",
    "vendor\laravel\pail",
    "vendor\laravel\sail",
    "vendor\mockery",
    "vendor\nunomaduro\collision",
    "vendor\phpunit",
    "vendor\sebastian",
    "vendor\phar-io",
    "vendor\myclabs",
    "vendor\theseer",
    "vendor\doctrine\instantiator",
    "vendor\hamcrest"
)

$foundDevVendor = @()
foreach ($relativePath in $devVendorPaths) {
    $fullPath = [IO.Path]::Combine($ProjectRoot, $relativePath)
    if (Test-Path -LiteralPath $fullPath) {
        $foundDevVendor += $relativePath
    }
}

if ($foundDevVendor.Count -gt 0) {
    Write-Warning "Paket dev terdeteksi di vendor: $($foundDevVendor -join ', ')"
    if (-not $CheckOnly) {
        throw "Vendor masih berisi paket dev. Jalankan 'composer install --no-dev --optimize-autoloader' pada salinan proyek produksi, lalu ulangi script ini. Script tidak menghapus vendor dev agar development lokal tetap aman."
    }
}

$pdfRelativePath = "public\docs\panduan-pkm-2026-full.pdf"
$pdfFullPath = [IO.Path]::Combine($ProjectRoot, $pdfRelativePath)
$excludePdf = $false

if (Test-Path -LiteralPath $pdfFullPath) {
    $pdfSize = (Get-Item -LiteralPath $pdfFullPath).Length
    if ($pdfSize -gt 9.5MB) {
        $excludePdf = $true
        Write-Warning ("{0} berukuran {1} (> 9.5 MB) dan akan dikecualikan. Set PKM_FULL_PDF_URL ke direct-download Google Drive." -f $pdfRelativePath, (Format-Bytes $pdfSize))
    }
}

if ($CheckOnly) {
    Write-Host "`nCheck-only selesai. Tidak ada file yang disalin." -ForegroundColor Yellow
    return
}

# -----------------------------------------------------------------------------
# 3. Siapkan folder output
# -----------------------------------------------------------------------------
Write-Section "3. Menyalin file wajib"
$OutputPath = [IO.Path]::GetFullPath([IO.Path]::Combine($ProjectRoot, $OutputDir))
$projectRootFull = [IO.Path]::GetFullPath($ProjectRoot)

if ($OutputPath -eq $projectRootFull -or -not $OutputPath.StartsWith($projectRootFull + [IO.Path]::DirectorySeparatorChar, [StringComparison]::OrdinalIgnoreCase)) {
    throw "OutputDir harus berada di dalam folder proyek."
}

if (Test-Path -LiteralPath $OutputPath) {
    if (-not $Force) {
        throw "Folder output sudah ada: $OutputPath. Gunakan -Force untuk menghapusnya."
    }
    Remove-Item -LiteralPath $OutputPath -Recurse -Force
}

New-Item -ItemType Directory -Path $OutputPath -Force | Out-Null

$foldersToCopy = @(
    "app",
    "bootstrap",
    "config",
    "database",
    "public",
    "resources",
    "routes",
    "vendor"
)

foreach ($folder in $foldersToCopy) {
    $source = [IO.Path]::Combine($ProjectRoot, $folder)
    $destination = [IO.Path]::Combine($OutputPath, $folder)
    Copy-Tree -Source $source -Destination $destination
    Write-Host "  copied $folder" -ForegroundColor DarkGray
}

# Struktur storage kosong (tanpa log/cache/session lama).
$storageDirs = @(
    "storage\app\private",
    "storage\app\public",
    "storage\framework\cache\data",
    "storage\framework\sessions",
    "storage\framework\testing",
    "storage\framework\views",
    "storage\logs"
)

foreach ($relativeDir in $storageDirs) {
    New-Item -ItemType Directory -Path ([IO.Path]::Combine($OutputPath, $relativeDir)) -Force | Out-Null
}

$storageKeepFiles = @(
    "storage\app\.gitignore",
    "storage\app\private\.gitignore",
    "storage\app\public\.gitignore",
    "storage\framework\.gitignore",
    "storage\framework\cache\.gitignore",
    "storage\framework\cache\data\.gitignore",
    "storage\framework\sessions\.gitignore",
    "storage\framework\testing\.gitignore",
    "storage\framework\views\.gitignore",
    "storage\logs\.gitignore"
)

foreach ($relativeFile in $storageKeepFiles) {
    $source = [IO.Path]::Combine($ProjectRoot, $relativeFile)
    if (Test-Path -LiteralPath $source) {
        $destination = [IO.Path]::Combine($OutputPath, $relativeFile)
        New-Item -ItemType Directory -Path (Split-Path -Parent $destination) -Force | Out-Null
        Copy-Item -LiteralPath $source -Destination $destination -Force
    }
}

# File root yang wajib ikut.
$rootFiles = @(
    "artisan",
    "composer.json",
    "composer.lock",
    ".htaccess",
    ".env.infinityfree.example"
)

foreach ($file in $rootFiles) {
    $source = [IO.Path]::Combine($ProjectRoot, $file)
    if (Test-Path -LiteralPath $source) {
        Copy-Item -LiteralPath $source -Destination ([IO.Path]::Combine($OutputPath, $file)) -Force
    }
}

# -----------------------------------------------------------------------------
# 4. Bersihkan file yang tidak boleh diupload
# -----------------------------------------------------------------------------
Write-Section "4. Membersihkan file terlarang/besar"

$bootstrapCache = [IO.Path]::Combine($OutputPath, "bootstrap\cache")
if (Test-Path -LiteralPath $bootstrapCache) {
    Get-ChildItem -LiteralPath $bootstrapCache -File -Force -Filter "*.php" -ErrorAction SilentlyContinue |
        Remove-Item -Force
}

Get-ChildItem -LiteralPath $OutputPath -Recurse -File -Force -Filter "*.log" -ErrorAction SilentlyContinue |
    Remove-Item -Force

Get-ChildItem -LiteralPath ([IO.Path]::Combine($OutputPath, "resources")) -Recurse -File -Force -Filter "*.zip" -ErrorAction SilentlyContinue |
    Remove-Item -Force

if ($excludePdf) {
    $pdfOutputPath = [IO.Path]::Combine($OutputPath, $pdfRelativePath)
    if (Test-Path -LiteralPath $pdfOutputPath) {
        Remove-Item -LiteralPath $pdfOutputPath -Force
    }
}

# -----------------------------------------------------------------------------
# 5. Validasi output akhir
# -----------------------------------------------------------------------------
Write-Section "5. Validasi output akhir"
$outputFiles = @(Get-ChildItem -LiteralPath $OutputPath -Recurse -File -Force)

$largeJsFiles = @(
    $outputFiles |
        Where-Object { $_.Extension -eq ".js" -and $_.Length -gt 900KB } |
        Sort-Object Length -Descending
)

$oversizedFiles = @(
    $outputFiles |
        Where-Object { $_.Length -gt 9.5MB } |
        Sort-Object Length -Descending
)

if ($largeJsFiles.Count -gt 0) {
    Write-Host "File JavaScript > 900 KB di output:" -ForegroundColor Red
    $largeJsFiles | ForEach-Object {
        Write-Host ("  {0,10}  {1}" -f (Format-Bytes $_.Length), $_.FullName.Substring($OutputPath.Length + 1))
    }
    throw "Output masih berisi file JavaScript > 900 KB."
}

if ($oversizedFiles.Count -gt 0) {
    Write-Host "File > 9.5 MB di output:" -ForegroundColor Red
    $oversizedFiles | ForEach-Object {
        Write-Host ("  {0,10}  {1}" -f (Format-Bytes $_.Length), $_.FullName.Substring($OutputPath.Length + 1))
    }
    throw "Output masih berisi file > 9.5 MB."
}

# -----------------------------------------------------------------------------
# 6. Hitung inode & tampilkan ringkasan
# -----------------------------------------------------------------------------
Write-Section "6. Ringkasan output"
$allItems = @(Get-ChildItem -LiteralPath $OutputPath -Recurse -Force)
$fileCount = @($allItems | Where-Object { -not $_.PSIsContainer }).Count
$directoryCount = @($allItems | Where-Object { $_.PSIsContainer }).Count + 1
$inodeEstimate = $fileCount + $directoryCount
$totalSize = ($outputFiles | Measure-Object Length -Sum).Sum

Write-Host ("Folder output : {0}" -f $OutputPath)
Write-Host ("Jumlah file   : {0:N0}" -f $fileCount)
Write-Host ("Jumlah folder : {0:N0}" -f $directoryCount)
Write-Host ("Estimasi inode: {0:N0}" -f $inodeEstimate)
Write-Host ("Total ukuran  : {0}" -f (Format-Bytes $totalSize))

Write-Host "`n10 file terbesar:" -ForegroundColor Cyan
$outputFiles |
    Sort-Object Length -Descending |
    Select-Object -First 10 |
    ForEach-Object {
        Write-Host ("  {0,10}  {1}" -f (Format-Bytes $_.Length), $_.FullName.Substring($OutputPath.Length + 1))
    }

if ($inodeEstimate -ge 30000) {
    throw "Estimasi inode >= 30.000 (batas InfinityFree). Kurangi file vendor/public sebelum upload."
}
elseif ($inodeEstimate -ge 25000) {
    Write-Warning "Estimasi inode >= 25.000, mendekati batas 30.000. Pertimbangkan mengurangi file vendor."
}
else {
    Write-Host "`nInode aman (< 25.000)." -ForegroundColor Green
}

Write-Host "`nSelesai. Upload isi folder '$OutputDir' ke /htdocs via FileZilla." -ForegroundColor Green
Write-Host "Jangan lupa: salin .env.infinityfree.example menjadi .env di server, isi kredensial, lalu import database MySQL." -ForegroundColor Yellow
