# start-studio-stack.ps1 — idempotent startup for the STUDIO-4070TI stack.
#   LM Studio dev server  :1234
#   rea-remake API        :7310
#   DeepSeek Harness web  :3080  (opens the browser on the chat; last session restores)
# Run at logon via the HKCU Run key "Studio4070tiStartStack".
# Task Scheduler equivalent (needs an elevated shell once):
#   schtasks /Create /TN "Studio4070ti-StartStack" /TR "<this command>" /SC ONLOGON /DELAY 0000:45 /F

param([int]$DelaySeconds = 0)

$ErrorActionPreference = "Continue"
if ($DelaySeconds -gt 0) { Start-Sleep -Seconds $DelaySeconds }

$root = Split-Path -Parent $PSScriptRoot
$logs = Join-Path $root "logs"
New-Item -ItemType Directory -Force -Path $logs | Out-Null

function Write-Log { param([string]$Line) "$(Get-Date -Format o)  $Line" | Out-File (Join-Path $logs "start-studio-stack.log") -Append -Encoding utf8 }

function Test-Port { param([int]$Port)
  try {
    $conn = Get-NetTCPConnection -LocalPort $Port -State Listen -ErrorAction SilentlyContinue
    return [bool]$conn
  } catch { return $false }
}

function Wait-Port { param([int]$Port, [int]$Seconds = 60)
  $deadline = (Get-Date).AddSeconds($Seconds)
  while ((Get-Date) -lt $deadline) {
    if (Test-Port $Port) { return $true }
    Start-Sleep -Seconds 2
  }
  return $false
}

# 1. LM Studio dev server (port 1234)
if (-not (Test-Port 1234)) {
  $lms = "$env:USERPROFILE\.lmstudio\bin\lms.exe"
  if (-not (Test-Path $lms)) { $lms = "$env:LOCALAPPDATA\Programs\LM Studio\resources\app\.webpack\lms.exe" }
  if (Test-Path $lms) {
    Write-Log "starting LM Studio dev server: $lms"
    Start-Process -FilePath $lms -ArgumentList "server", "start" -RedirectStandardOutput (Join-Path $logs "lms-server.out.log") -RedirectStandardError (Join-Path $logs "lms-server.err.log") -WindowStyle Hidden
  } else {
    Write-Log "LM Studio CLI not found; skipping"
  }
} else { Write-Log "LM Studio dev server already up (:1234)" }

# 1b. Warm the default chat model (detached; no-op when already loaded)
$lmsPath = "$env:USERPROFILE\.lmstudio\bin\lms.exe"
if (-not (Test-Path $lmsPath)) { $lmsPath = "$env:LOCALAPPDATA\Programs\LM Studio\resources\app\.webpack\lms.exe" }
if (Test-Path $lmsPath) {
  Start-Process -FilePath $lmsPath -ArgumentList "load", "qwen2.5-coder-7b-instruct" -RedirectStandardOutput (Join-Path $logs "lms-load.out.log") -RedirectStandardError (Join-Path $logs "lms-load.err.log") -WindowStyle Hidden
  Write-Log "warming qwen2.5-coder-7b-instruct (detached)"
}

# 2. rea-remake API (port 7310)
if (-not (Test-Port 7310)) {
  $api = Join-Path $root "repos\rea-remake-api\src\server.js"
  if (Test-Path $api) {
    Write-Log "starting rea-remake-api: node $api"
    Start-Process -FilePath "node" -ArgumentList $api -WorkingDirectory (Split-Path $api) -RedirectStandardOutput (Join-Path $logs "rea-api.out.log") -RedirectStandardError (Join-Path $logs "rea-api.err.log") -WindowStyle Hidden
  } else { Write-Log "rea-remake-api missing: $api" }
} else { Write-Log "rea-remake-api already up (:7310)" }

# 3. DeepSeek Harness — Desktop app preferred; web profile (port 3080) as fallback
$desktopUp = (Get-Process 'DeepSeek Harness' -ErrorAction SilentlyContinue) -ne $null
if ($desktopUp) {
  Write-Log "DeepSeek Harness Desktop already running; skipping web instance"
} elseif (-not (Test-Port 3080)) {
  $dsh = Get-Command dsh.cmd -ErrorAction SilentlyContinue
  if (-not $dsh) { $dsh = Get-Command dsh -ErrorAction SilentlyContinue }
  if ($dsh) {
    Write-Log "starting DeepSeek Harness: $($dsh.Source) web --port 3080"
    Start-Process -FilePath "cmd.exe" -ArgumentList "/c", "`"$($dsh.Source)`" web --port 3080" -WorkingDirectory $root -RedirectStandardOutput (Join-Path $logs "dsh-web.out.log") -RedirectStandardError (Join-Path $logs "dsh-web.err.log") -WindowStyle Hidden
  } else { Write-Log "dsh CLI not found on PATH; skipping" }
} else { Write-Log "DeepSeek Harness already up (:3080)" }

# 4. Summary
$lm = Wait-Port 1234 90
$apiOk = Wait-Port 7310 30
$dshUp = $desktopUp -or (Test-Port 3080)
$dshOk = $dshUp
Write-Log "stack status -> lmstudio=$lm api=$apiOk dsh=$dshOk"
Write-Host "stack status -> lmstudio=$lm api=$apiOk dsh=$dshOk"

