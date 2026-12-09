param(
    [Parameter(Mandatory=$true)][string]$PayloadPath,
    [string]$OutputDirectory = (Join-Path (Get-Location) '.cache\completion-popup'),
    [switch]$PreviewOnly
)
$ErrorActionPreference = 'Stop'
$renderer = Join-Path $PSScriptRoot 'notify-task-complete.ps1'
$payload = (Resolve-Path -LiteralPath $PayloadPath).Path
[void](New-Item -ItemType Directory -Force -Path $OutputDirectory)
$output = (Resolve-Path -LiteralPath $OutputDirectory).Path
$runId = [DateTime]::Now.ToString('yyyyMMdd-HHmmss-fff') + '-' + [Guid]::NewGuid().ToString('N').Substring(0,6)
$stdout = Join-Path $output ($runId + '.stdout.log')
$stderr = Join-Path $output ($runId + '.stderr.log')
$preview = Join-Path $output ($runId + '.png')
# Only trusted filesystem paths enter the command line; task text stays in UTF-8 JSON.
$argsList = @('-NoProfile','-NonInteractive','-STA','-ExecutionPolicy','Bypass','-File',('"'+$renderer+'"'),'-PayloadPath',('"'+$payload+'"'),'-PreviewPath',('"'+$preview+'"'))
if ($PreviewOnly) { $argsList += '-PreviewOnly' }
$exe = Join-Path $env:SystemRoot 'System32\WindowsPowerShell\v1.0\powershell.exe'
$process = Start-Process -FilePath $exe -ArgumentList $argsList -WindowStyle Hidden -RedirectStandardOutput $stdout -RedirectStandardError $stderr -PassThru
$ready = $false
$expected = if ($PreviewOnly) { 'Popup preview rendered.' } else { 'Completion popup displayed (silent).' }
$timer = [Diagnostics.Stopwatch]::StartNew()
while ($timer.Elapsed.TotalSeconds -lt 15) {
    if ((Test-Path -LiteralPath $stdout) -and (Get-Content -LiteralPath $stdout -Raw) -like ('*'+$expected+'*')) { $ready=$true;break }
    $process.Refresh()
    if ($process.HasExited) { break }
    Start-Sleep -Milliseconds 150
}
# A fast PreviewOnly process may exit before the polling read.
if (-not $ready -and (Test-Path -LiteralPath $stdout)) { $ready = (Get-Content -LiteralPath $stdout -Raw) -like ('*'+$expected+'*') }
if (-not $ready) { throw ('Popup was not confirmed. Inspect '+$stderr+' and '+$stdout+'. Do not launch duplicate retries before checking this process: '+$process.Id) }
[pscustomobject]@{ ProcessId=$process.Id; Displayed=(-not [bool]$PreviewOnly); Preview=$preview; Stdout=$stdout; Stderr=$stderr } | ConvertTo-Json -Compress
