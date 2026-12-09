# install-all.ps1 — npm install in every rea-remake repo.
$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $PSScriptRoot

$repos = @("rea-remake-anything", "rea-remake-cli", "rea-remake-api", "rea-remake-mcps")
foreach ($repo in $repos) {
  $dir = Join-Path $root "repos\$repo"
  Write-Host "== npm install: $dir"
  Push-Location $dir
  npm install --no-audit --no-fund
  Pop-Location
}
Write-Host "All repos installed."
