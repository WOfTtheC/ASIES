<#
.SYNOPSIS
    ASIES Güvenli Git Senkronizasyon ve Kayıt Aracı.
.DESCRIPTION
    Başkasının commit'inin üzerine yazılmasını önlemek için her gönderim öncesi
    uzak depodan son değişiklikleri rebase ile çeker, çakışma varsa durur.
.EXAMPLE
    .\scripts\asies-git.ps1 status
    .\scripts\asies-git.ps1 sync
    .\scripts\asies-git.ps1 save "Ana sayfa kitap tasarımını güncelledim"
#>
param(
    [Parameter(Position = 0)]
    [ValidateSet("status", "sync", "save")]
    [string]$Action = "status",

    [Parameter(Position = 1)]
    [string]$Message = ""
)

$ErrorActionPreference = "Stop"

$RepoRoot = Resolve-Path (Join-Path $PSScriptRoot "..")
Set-Location $RepoRoot

if (-not (Test-Path ".git")) {
    Write-Host "❌ Bu klasör henüz bir Git deposu değil. Önce .\scripts\setup-protection.ps1 çalıştır." -ForegroundColor Red
    exit 1
}

$CurrentBranch = (git symbolic-ref --short HEAD 2>$null)
$Role = if (Test-Path ".asies-role") { (Get-Content ".asies-role" -Raw).Trim() } else { "TANIMSIZ" }
$HasRemote = [bool](git remote)

function Show-Status {
    Write-Host ""
    Write-Host "=== ASIES Koruma & Git Durumu ===" -ForegroundColor Cyan
    Write-Host "Aktif Rol   : $Role"
    Write-Host "Aktif Dal   : $CurrentBranch"
    Write-Host "Uzak Depo   : $(if ($HasRemote) { (git remote get-url origin 2>$null) } else { 'Henüz bağlı değil' })"
    Write-Host ""
    git status -sb
    Write-Host ""
}

function Invoke-SafeSync {
    if (-not $HasRemote) {
        Write-Host "⚠️  Henüz bir GitHub uzak deposu (origin) bağlı değil." -ForegroundColor Yellow
        return
    }

    Write-Host "1/2 Uzak depodaki son değişiklikler kontrol ediliyor (git fetch)..." -ForegroundColor Cyan
    git fetch --all --prune

    $remoteBranchExists = git ls-remote --heads origin $CurrentBranch
    if ($remoteBranchExists) {
        Write-Host "2/2 '$CurrentBranch' dalı rebase ile güncelleniyor (üzerine yazma yok)..." -ForegroundColor Cyan
        git pull --rebase --autostash origin $CurrentBranch
        if ($LASTEXITCODE -ne 0) {
            Write-Host ""
            Write-Host "❌ ÇAKIŞMA (CONFLICT) TESPİT EDİLDİ!" -ForegroundColor Red
            Write-Host "   Hiçbir veri silinmedi. Çakışan dosyaları düzeltip şunu çalıştır:" -ForegroundColor Yellow
            Write-Host "   git add . ; git rebase --continue" -ForegroundColor White
            exit 1
        }
    }

    # main dalındaki son ortak güncellemeleri de kontrol et
    $remoteMainExists = git ls-remote --heads origin main
    if ($remoteMainExists -and $CurrentBranch -ne "main") {
        Write-Host "[BİLGİ] 'origin/main' ile güncellik kontrol ediliyor..." -ForegroundColor Cyan
        git rebase --autostash origin/main
        if ($LASTEXITCODE -ne 0) {
            Write-Host ""
            Write-Host "❌ 'main' ile çakışma tespit edildi. Hiçbir veri silinmedi!" -ForegroundColor Red
            Write-Host "   Çakışan dosyaları çözüp 'git rebase --continue' veya iptal için 'git rebase --abort' kullan." -ForegroundColor Yellow
            exit 1
        }
    }

    Write-Host "[OK] Çalışma alanın tamamen güncel!" -ForegroundColor Green
}

switch ($Action) {
    "status" {
        Show-Status
    }
    "sync" {
        Invoke-SafeSync
    }
    "save" {
        if ([string]::IsNullOrWhiteSpace($Message)) {
            $Message = Read-Host "Commit mesajını yaz (ne yaptın?)"
            if ([string]::IsNullOrWhiteSpace($Message)) {
                Write-Host "❌ Commit mesajı boş olamaz." -ForegroundColor Red
                exit 1
            }
        }

        if ($CurrentBranch -eq "main") {
            Write-Host "❌ 'main' dalında doğrudan kayıt yapılamaz. Önce kendi dalına geç!" -ForegroundColor Red
            exit 1
        }

        # Önce değişiklikleri sahnele ve commit et (pre-commit yetki kontrolünü tetikler)
        git add -A
        $staged = git diff --cached --name-only
        if (-not $staged) {
            Write-Host "ℹ️  Kaydedilecek yeni değişiklik yok." -ForegroundColor Yellow
        } else {
            git commit -m $Message
            if ($LASTEXITCODE -ne 0) {
                Write-Host "❌ Commit koruma kuralları nedeniyle durduruldu." -ForegroundColor Red
                exit 1
            }
            Write-Host "[OK] Yerel commit başarıyla oluşturuldu." -ForegroundColor Green
        }

        # Uzak depo varsa önce güvenli senkronizasyon, sonra güvenli push (ASLA --force yok!)
        if ($HasRemote) {
            Invoke-SafeSync
            Write-Host "Değişiklikler '$CurrentBranch' dalına güvenle gönderiliyor..." -ForegroundColor Cyan
            git push -u origin $CurrentBranch
            if ($LASTEXITCODE -ne 0) {
                Write-Host "❌ Push koruma kuralları nedeniyle durduruldu." -ForegroundColor Red
                exit 1
            }
            Write-Host "[OK] Değişikliklerin güvenle GitHub'a gönderildi!" -ForegroundColor Green
        } else {
            Write-Host "[BİLGİ] Değişiklikler yerelde kaydedildi. GitHub uzak deposu bağlandığında gönderilebilir." -ForegroundColor Yellow
        }
    }
}
