param([string]$BrowserPath = 'C:\Program Files\Google\Chrome\Application\chrome.exe')

$ErrorActionPreference = 'Stop'
$projectRoot = Split-Path -Parent $PSScriptRoot
$resultDirectory = Join-Path $env:TEMP ('aula-segura-check-' + [guid]::NewGuid().ToString('N'))
New-Item -ItemType Directory -Path $resultDirectory | Out-Null

function Invoke-HeadlessCheck {
    param([string[]]$BrowserArguments, [string]$Name)
    $stdoutPath = Join-Path $resultDirectory ($Name + '.html')
    $stderrPath = Join-Path $resultDirectory ($Name + '.log')
    $profilePath = Join-Path $resultDirectory ($Name + '-profile')
    $commonArguments = @('--headless', '--disable-gpu', '--no-first-run', '--no-default-browser-check', '--disable-background-networking', '--allow-file-access-from-files', ('--user-data-dir="' + $profilePath + '"'))
    $process = Start-Process -FilePath $BrowserPath -ArgumentList ($commonArguments + $BrowserArguments) -WindowStyle Hidden -PassThru -RedirectStandardOutput $stdoutPath -RedirectStandardError $stderrPath
    if (-not $process.WaitForExit(45000)) {
        Stop-Process -Id $process.Id -Force -ErrorAction SilentlyContinue
        throw "El navegador no terminó en 45 segundos. Registro: $stderrPath"
    }
    return $stdoutPath
}

$testUrl = ([uri](Join-Path $PSScriptRoot 'browser.html')).AbsoluteUri
$testOutput = Invoke-HeadlessCheck -Name 'checks' -BrowserArguments @('--dump-dom', '--virtual-time-budget=20000', '--window-size=1600,1000', ('"' + $testUrl + '"'))
$dom = Get-Content -LiteralPath $testOutput -Raw -Encoding UTF8
if ([string]::IsNullOrWhiteSpace($dom)) { throw "El navegador no produjo un resultado. Registro: $(Join-Path $resultDirectory 'checks.log')" }
$summary = [regex]::Match($dom, '<p id="summary"[^>]*>(.*?)</p>').Groups[1].Value
Write-Output $summary
$failures = [regex]::Matches($dom, '<li class="fail">(.*?)</li>')
foreach ($failure in $failures) { Write-Output ([System.Net.WebUtility]::HtmlDecode($failure.Groups[1].Value)) }
Write-Output "Resultados: $testOutput"
if ($dom -notmatch 'data-test-status="passed"') { exit 1 }

$appUrl = ([uri](Join-Path $projectRoot 'index.html')).AbsoluteUri
foreach ($preview in @(@{ Name = 'desktop'; Width = 1440; Height = 1100 }, @{ Name = 'mobile'; Width = 390; Height = 1100 })) {
    $imagePath = Join-Path $resultDirectory ($preview.Name + '.png')
    $null = Invoke-HeadlessCheck -Name $preview.Name -BrowserArguments @(('--window-size=' + $preview.Width + ',' + $preview.Height), '--hide-scrollbars', '--virtual-time-budget=1500', ('--screenshot="' + $imagePath + '"'), ('"' + $appUrl + '"'))
    if (-not (Test-Path -LiteralPath $imagePath)) { throw "No se generó la captura $imagePath" }
    Write-Output "Captura: $imagePath"
}
