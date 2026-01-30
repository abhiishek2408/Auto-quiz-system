param(
  [string]$OutputPath = "artifacts\test-run.mp4",
  [int]$DurationSeconds = 600,
  [int]$Fps = 30
)

$ffmpegCmd = Get-Command ffmpeg -ErrorAction SilentlyContinue
if (-not $ffmpegCmd) {
  $ffmpegPath = Get-ChildItem -Recurse -Filter ffmpeg.exe "$env:LOCALAPPDATA\Microsoft\WinGet\Packages" -ErrorAction SilentlyContinue |
    Select-Object -First 1 -Expand FullName
} else {
  $ffmpegPath = $ffmpegCmd.Source
}

if (-not $ffmpegPath) {
  Write-Error "ffmpeg not found. Install ffmpeg and ensure it is in PATH."
  exit 1
}

$root = Split-Path -Parent $PSScriptRoot
$fullOutput = Join-Path $root $OutputPath

Write-Host "Recording screen to $fullOutput for $DurationSeconds seconds..."
& $ffmpegPath -y -f gdigrab -framerate $Fps -i desktop -t $DurationSeconds "$fullOutput"
