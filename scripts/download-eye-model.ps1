# Downloads HuBMAP Visible Human female right eye (CC BY 4.0)
$outDir = Join-Path $PSScriptRoot "..\public\models"
$outFile = Join-Path $outDir "VH_F_Eye_R.glb"
$url = "https://raw.githubusercontent.com/hubmapconsortium/ccf-releases/main/v1.2/models/VH_F_Eye_R.glb"

New-Item -ItemType Directory -Force -Path $outDir | Out-Null
Write-Host "Downloading eye GLB (~9 MB)..."
curl.exe -L --retry 3 -o $outFile $url
$size = (Get-Item $outFile).Length
if ($size -lt 1000000) {
  Write-Error "Download failed or file too small ($size bytes)."
  exit 1
}
Write-Host "Saved to $outFile ($([math]::Round($size/1MB, 2)) MB)"
