<#
.SYNOPSIS
    ASIES Projesi Çoklu Çalışma Koruma Sistemi Kurulum Scripti.
.DESCRIPTION
    Yerel Git kancalarını (.githooks), güvenli pull/rebase ayarlarını ve
    ekip üyesinin yetkili dalını/rolünü tek seferde yapılandırır.
.EXAMPLE
    .\scripts\setup-protection.ps1 -Role ana-site
    .\scripts\setup-protection.ps1 -Role math
#>
param(
    [ValidateSet("ana-site", "tr", "math", "fen", "sosyal", "eng", "")]
    [string]$Role = ""
)

$ErrorActionPreference = "Stop"

# Proje kök dizinine geç
$RepoRoot = Resolve-Path (Join-Path $PSScriptRoot "..")
Set-Location $RepoRoot

if (-not (Test-Path ".git")) {
    Write-Host "Git deposu henüz başlatılmamış. Başlatılıyor (varsayılan dal: main)..." -ForegroundColor Yellow
    git init -b main
}

# 1. Yerel koruma kancalarını aktif et
git config core.hooksPath .githooks

# 2. Veri kaybını önleyen güvenli Git ayarları
git config pull.rebase true
git config rebase.autoStash true
git config push.default simple
git config fetch.prune true

Write-Host "[OK] Git koruma kancaları (.githooks) ve güvenli rebase ayarları aktif edildi." -ForegroundColor Green

# 3. Rol seçimi
if ([string]::IsNullOrWhiteSpace($Role)) {
    Write-Host ""
    Write-Host "ASIES Ekip Rolünü Seç:" -ForegroundColor Cyan
    Write-Host "  1) ana-site  -> Egemen Gülaçar (Ana Web Sitesi & GitHub)"
    Write-Host "  2) tr        -> Türkçe Dersi"
    Write-Host "  3) math      -> Matematik Dersi"
    Write-Host "  4) fen       -> Fen Bilimleri Dersi"
    Write-Host "  5) sosyal    -> Sosyal Bilgiler Dersi"
    Write-Host "  6) eng       -> İngilizce Dersi"
    $choice = Read-Host "Seçimin (1-6 veya kod)"
    switch ($choice.Trim().ToLower()) {
        "1" { $Role = "ana-site" }
        "ana-site" { $Role = "ana-site" }
        "2" { $Role = "tr" }
        "tr" { $Role = "tr" }
        "3" { $Role = "math" }
        "math" { $Role = "math" }
        "4" { $Role = "fen" }
        "fen" { $Role = "fen" }
        "5" { $Role = "sosyal" }
        "sosyal" { $Role = "sosyal" }
        "6" { $Role = "eng" }
        "eng" { $Role = "eng" }
        default {
            Write-Host "Geçersiz seçim. Lütfen tekrar dene." -ForegroundColor Red
            exit 1
        }
    }
}

# Rolü yerel .asies-role dosyasına BOM olmadan yaz (git tarafından yoksayılır)
[System.IO.File]::WriteAllText((Join-Path $RepoRoot ".asies-role"), $Role, (New-Object System.Text.UTF8Encoding($false)))

$BranchMap = @{
    "ana-site" = "feature/ana-site"
    "tr"       = "ders/tr"
    "math"     = "ders/math"
    "fen"      = "ders/fen"
    "sosyal"   = "ders/sosyal"
    "eng"      = "ders/eng"
}
$TargetBranch = $BranchMap[$Role]

Write-Host "[OK] Aktif rol: $Role | Hedef çalışma dalı: $TargetBranch" -ForegroundColor Green

# Eğer en az bir commit varsa hedef dala geç veya oluştur
$hasCommit = $false
try {
    git rev-parse --verify HEAD 2>$null | Out-Null
    if ($LASTEXITCODE -eq 0) { $hasCommit = $true }
} catch { $hasCommit = $false }

if ($hasCommit) {
    $branchExists = git branch --list $TargetBranch
    if ($branchExists) {
        git checkout $TargetBranch
    } else {
        git checkout -b $TargetBranch
    }
    Write-Host "[OK] '$TargetBranch' dalına geçildi. Güvenle çalışabilirsin!" -ForegroundColor Green
} else {
    Write-Host "[BİLGİ] Henüz ilk commit yapılmadı. İlk commit sonrasında '$TargetBranch' dalına geçilecektir." -ForegroundColor Yellow
}
