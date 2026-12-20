# Watches Downloads for "HarshKumar's_Resume.pdf" (also "(1)" duplicates),
# copies it to public/Harsh-Kumar-Resume.pdf, commits ONLY that file and pushes.
# Run once:  powershell -File scripts\resume-sync.ps1 -Once
# Run forever (installed by install-resume-sync.ps1): no args.
param(
  [string]$Downloads = (New-Object -ComObject Shell.Application).NameSpace("shell:Downloads").Self.Path,
  [string]$Pattern = "HarshKumar*Resume*.pdf",
  [switch]$Once
)

$repo = Split-Path -Parent $PSScriptRoot
$target = Join-Path $repo "public\Harsh-Kumar-Resume.pdf"
$logFile = Join-Path $PSScriptRoot "resume-sync.log"

Add-Type -AssemblyName System.Windows.Forms
Add-Type -AssemblyName System.Drawing

function Log($m) { "$(Get-Date -Format s)  $m" | Add-Content -Path $logFile }

function Notify($title, $text) {
  try {
    $n = New-Object System.Windows.Forms.NotifyIcon
    $n.Icon = [System.Drawing.SystemIcons]::Information
    $n.Visible = $true
    $n.ShowBalloonTip(5000, $title, $text, [System.Windows.Forms.ToolTipIcon]::Info)
    Start-Sleep -Seconds 6
    $n.Dispose()
  } catch { Log "notify failed: $_" }
}

function Get-Hash($p) { if (Test-Path $p) { (Get-FileHash $p -Algorithm SHA256).Hash } else { "" } }

function Test-Ready($f) {
  try {
    $s = [System.IO.File]::Open($f.FullName, 'Open', 'Read', 'None'); $s.Close()
    $head = [System.IO.File]::ReadAllBytes($f.FullName)[0..3]
    return ([System.Text.Encoding]::ASCII.GetString($head) -eq "%PDF")
  } catch { return $false }
}

function Sync-Resume {
  $f = Get-ChildItem -Path $Downloads -Filter $Pattern -File -ErrorAction SilentlyContinue |
       Sort-Object LastWriteTime -Descending | Select-Object -First 1
  if (-not $f) { return }
  if ((Get-Hash $f.FullName) -eq (Get-Hash $target)) { return }   # already published
  Start-Sleep -Seconds 2
  if (-not (Test-Ready $f)) { return }                             # still downloading

  Log "new resume: $($f.Name)"
  Copy-Item $f.FullName $target -Force
  Push-Location $repo
  try {
    git add -- "public/Harsh-Kumar-Resume.pdf" | Out-Null
    git commit -m "Update resume" -- "public/Harsh-Kumar-Resume.pdf" 2>&1 | ForEach-Object { Log $_ }
    $out = git pull --rebase --autostash 2>&1       # the sync-projects bot also pushes to main
    if ($LASTEXITCODE -eq 0) { $out = git push 2>&1 }
    if ($LASTEXITCODE -ne 0) {
      Log "push failed: $out"
      Notify "Resume push FAILED" "Committed locally but push failed. See scripts\resume-sync.log"
    } else {
      Log "pushed"
      Notify "Resume updated" "Pushed to GitHub. Vercel will redeploy in ~1-2 min."
    }
  } finally { Pop-Location }
}

if ($Once) { Sync-Resume; exit }
Log "watcher started ($Downloads)"
while ($true) {
  try { Sync-Resume } catch { Log "error: $_" }
  Start-Sleep -Seconds 5
}
