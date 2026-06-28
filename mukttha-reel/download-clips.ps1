# download-clips.ps1
# Run this in PowerShell from inside the mukttha-reel folder
# It downloads all 13 clips from Google Drive into .\public\
#
# HOW TO RUN:
#   1. Open PowerShell (search "PowerShell" in Start menu)
#   2. cd to the mukttha-reel folder, e.g.:
#        cd C:\Users\ASUS\Desktop\mukttha-reel
#   3. Run:
#        powershell -ExecutionPolicy Bypass -File download-clips.ps1

$clips = @{
    "IMG_6665.MOV" = "1TsnvX12uZTF0kbRP2eYRhdF4b9bOPXGU"
    "IMG_6666.MOV" = "187tDeMjcB-oWVVdOjWgKWRwm3alOdp0P"
    "IMG_6667.MOV" = "1t42XFU3b0FnX_55IoEp7ESinJ21fLi4t"
    "IMG_6668.MOV" = "1juy7ChU6keyhBjO9mVWX55NGh-YxGowq"
    "IMG_6669.MOV" = "1wZa3e4GG3VCQJ0N-wPuFNZaIr9k1mfQJ"
    "IMG_6670.MOV" = "1gmV7XrBpnFuceGBYDjLaYNRhbev5SW_f"
    "IMG_6671.MOV" = "1b4ema9FohlMZb0C0glYasxJmtolnfKbJ"
    "IMG_6672.MOV" = "1zzsfoEV6nOnjQnzkCpTopFmQKLe1Aa3A"
    "IMG_6673.MOV" = "1O-XmQnDDDmVBApSWN9_MCQTycONkhNii"
    "IMG_6674.MOV" = "1AXY473fQzHOR0GaM-NbEZB9VGov24KV2"
    "IMG_6675.MOV" = "1TEShdbInJQJMa40fM6NpqrZhukyB7qig"
    "IMG_6676.MOV" = "1Ra_1495KLoy_dZjBv3w_8LpGoZYVt4ne"
    "IMG_6677.MOV" = "1idwzupuPHboayWRbDCcHljfvVFS9SN-M"
}

New-Item -ItemType Directory -Force -Path ".\public" | Out-Null

foreach ($name in $clips.Keys | Sort-Object) {
    $id   = $clips[$name]
    $dest = ".\public\$name"

    if (Test-Path $dest) {
        Write-Host "SKIP  $name (already exists)" -ForegroundColor Yellow
        continue
    }

    Write-Host "DOWN  $name ..." -ForegroundColor Cyan
    $url = "https://drive.google.com/uc?export=download&id=$id&confirm=t"

    try {
        $session  = New-Object Microsoft.PowerShell.Commands.WebRequestSession
        $response = Invoke-WebRequest -Uri $url -WebSession $session -MaximumRedirection 5 -OutFile $dest
        Write-Host "OK    $name" -ForegroundColor Green
    } catch {
        Write-Host "FAIL  $name - $_" -ForegroundColor Red
        Write-Host "      Manual link: https://drive.google.com/file/d/$id/view" -ForegroundColor DarkGray
    }
}

Write-Host ""
Write-Host "Done! Now run:   npm run studio" -ForegroundColor Green
