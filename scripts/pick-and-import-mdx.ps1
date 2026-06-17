$ErrorActionPreference = 'Stop'

$projectRoot = Split-Path -Parent $PSScriptRoot
Set-Location $projectRoot

Add-Type -AssemblyName System.Windows.Forms

$dialog = New-Object System.Windows.Forms.OpenFileDialog
$dialog.Title = 'Select MDX file to import'
$dialog.Filter = 'MDX files (*.mdx)|*.mdx|Markdown files (*.md)|*.md|All files (*.*)|*.*'
$dialog.Multiselect = $false
$dialog.InitialDirectory = $projectRoot

if ($dialog.ShowDialog() -ne [System.Windows.Forms.DialogResult]::OK) {
  Write-Host 'Import cancelled. No file selected.'
  exit 0
}

$filePath = $dialog.FileName
$slug = Read-Host 'Enter the content slug from content_items.slug'

if ([string]::IsNullOrWhiteSpace($slug)) {
  Write-Host 'Import cancelled. Slug is required.'
  exit 1
}

Write-Host ''
Write-Host "Importing file:" $filePath
Write-Host "Using slug:" $slug
Write-Host ''

node scripts/import-mdx.mjs --slug "$slug" --file "$filePath"

$exitCode = $LASTEXITCODE
Write-Host ''
if ($exitCode -eq 0) {
  Write-Host 'MDX import completed successfully.'
} else {
  Write-Host "MDX import failed with exit code $exitCode."
}

Read-Host 'Press Enter to close'
exit $exitCode
