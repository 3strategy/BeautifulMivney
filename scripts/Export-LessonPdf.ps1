<#
.SYNOPSIS
Export a Mivney or Yesodot Markdown lesson to a sibling A4 PDF.
.EXAMPLE
.\scripts\Export-LessonPdf.ps1 .\mivney\8summary\unit4-examples.md
.EXAMPLE
powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\scripts\Export-LessonPdf.ps1 .\mivney\8summary\unit4-examples.md -CodeSize 13 -OutputPath C:\Temp\Unit4-large.pdf
.EXAMPLE
.\scripts\Export-LessonPdf.ps1 -Url http://localhost:4000/mivney/8summary/unit4-examples/ -OutputPath C:\Temp\Unit4.pdf
.NOTES
Markdown mode builds the enclosing Jekyll site in WSL and uses its permalink.
No running server is needed. An existing output PDF is replaced on success.
URL mode skips the build and requires an output path. Closed details stay closed.
Requires Windows Node.js, this repo's Playwright dependency and Chrome or Edge.
#>
[CmdletBinding()]
param(
    [Parameter(Mandatory, Position = 0)]
    [Alias('Path', 'MdPath', 'Url')]
    [string]$MarkdownPath,
    [Parameter(Position = 1)]
    [string]$OutputPath,
    [ValidateRange(10, 18)]
    [double]$CodeSize = 11.5
)

$ErrorActionPreference = 'Stop'
$isUrl = $MarkdownPath -match '^https?://'
if ($isUrl) {
    if (!$OutputPath) { throw 'Specify -OutputPath when exporting a URL.' }
    $url = ([uri]$MarkdownPath).AbsoluteUri
} else {
    if ($MarkdownPath.StartsWith('/home/')) {
        $MarkdownPath = '\\wsl.localhost\Ubuntu' + $MarkdownPath.Replace('/', '\')
    }
    $source = Get-Item -LiteralPath $MarkdownPath
    if ($source.PSIsContainer -or $source.Extension -notin '.md', '.markdown') {
        throw 'Supply a Markdown lesson path or an HTTP(S) URL.'
    }
    if (!$OutputPath) { $OutputPath = [IO.Path]::ChangeExtension($source.FullName, '.pdf') }
}
if ($OutputPath -notlike '*.pdf') { throw 'OutputPath must end in .pdf.' }
$pdf = $ExecutionContext.SessionState.Path.GetUnresolvedProviderPathFromPSPath($OutputPath)
if (!(Test-Path -LiteralPath (Split-Path -Parent $pdf) -PathType Container)) {
    throw "Output folder does not exist: $pdf"
}
$repo = Split-Path -Parent $PSScriptRoot
$browser = @(
    "$env:ProgramFiles\Google\Chrome\Application\chrome.exe"
    "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe"
    "$env:LOCALAPPDATA\Google\Chrome\Application\chrome.exe"
) | Where-Object { Test-Path -LiteralPath $_ } | Select-Object -First 1
if (!$browser) { throw 'Install Chrome or Microsoft Edge first.' }

$localFiles = @()
if (!$isUrl) {
    $root = $source.Directory
    while ($root -and !(Test-Path -LiteralPath (Join-Path $root.FullName '_config.yml'))) {
        $root = $root.Parent
    }
    if (!$root) { throw "No Jekyll _config.yml above $MarkdownPath" }
    $siteRoot = $root.FullName
    $relative = $source.FullName.Substring($siteRoot.Length + 1).Replace('\', '/')
    $distro = 'Ubuntu'
    $workDir = $siteRoot
    if ($siteRoot -match '^\\\\(?:wsl\.localhost|wsl\$)\\([^\\]+)(\\.*)$') {
        $distro = $Matches[1]
        $workDir = $Matches[2].Replace('\', '/')
    }

    # Ask the same Jekyll build for the URL and output file, including index.md
    # and custom permalinks. Keep arbitrary lesson names out of shell syntax.
    $encoded = [Convert]::ToBase64String([Text.Encoding]::UTF8.GetBytes($relative))
    $build = @'
require 'jekyll'
require 'json'
source = ARGV.fetch(0).unpack1('m0').force_encoding('UTF-8')
site = Jekyll::Site.new(Jekyll.configuration('quiet' => true))
site.process
page = (site.pages + site.documents).find { |item| item.relative_path == source }
abort "No rendered Jekyll page for #{source}" unless page && File.file?(page.destination(site.dest))
file = page.destination(site.dest).delete_prefix(site.dest + '/')
puts 'LESSON:' + JSON.generate({url: page.url, file: file}, ascii_only: true)
'@
    Write-Verbose "Building $siteRoot"
    $result = $build | wsl.exe -d $distro --cd $workDir bash -lic "bundle exec ruby - $encoded"
    if ($LASTEXITCODE -ne 0) { throw "Jekyll failed to render $relative. $result" }
    $line = $result | Where-Object { $_ -like 'LESSON:*' } | Select-Object -Last 1
    if (!$line) { throw "Missing Jekyll output for $relative" }
    $page = $line.Substring(7) | ConvertFrom-Json
    $url = 'http://localhost' + $page.url
    $localFiles = @((Join-Path $siteRoot '_site'), $page.file)
    Write-Verbose "Rendering $url from the local build"
}

# Pass paths and the URL as arguments so spaces and quotes stay intact.
$render = @'
const [repo, executablePath, url, output, codeSize, siteDir, pageFile] = process.argv.slice(2);
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require(require.resolve('playwright', { paths: [repo] }));

(async () => {
  const browser = await chromium.launch({ executablePath });
  try {
    const page = await browser.newPage();
    if (siteDir) {
      // Only this tab sees the build. No port, running preview or local server is needed.
      const root = fs.realpathSync(siteDir);
      await page.route('http://localhost/**', async route => {
        const request = route.request();
        const relative = request.isNavigationRequest() && request.frame() === page.mainFrame()
          ? pageFile : decodeURIComponent(new URL(request.url()).pathname.slice(1));
        const file = path.resolve(root, relative);
        if (!file.startsWith(root + path.sep) || !fs.existsSync(file) ||
            !fs.realpathSync(file).startsWith(root + path.sep) || !fs.statSync(file).isFile()) {
          return route.fulfill({ status: 404 });
        }
        return route.fulfill({ path: file });
      });
    }
    const response = await page.goto(url, { waitUntil: 'domcontentloaded' });
    if (!response.ok()) throw new Error('HTTP ' + response.status() + ' at ' + url);
    await page.emulateMedia({ media: 'print', colorScheme: 'light' });
    await page.evaluate(() => {
      const main = document.querySelector('main');
      if (!main) throw new Error('No lesson found in <main>.');
      document.body.classList.add('light-theme');
      const title = document.querySelector('header h1');
      if (title) main.prepend(title);
      main.querySelectorAll('img[loading="lazy"]').forEach(img => img.loading = 'eager');
    });
    await page.addStyleTag({ content: `
      @page { size: A4; margin: 10mm; }
      body > :not(main), main button, main nav, #disqus_thread, .pager {
        display: none !important;
      }
      html, body, body > main, main > .row, main > .row > div {
        display: block !important; width: auto !important; max-width: none !important;
        min-width: 0 !important; min-height: 0 !important;
        margin: 0 !important; padding: 0 !important; transform: none !important;
        background: white !important; color: #111 !important;
        font: 12pt/1.35 Arial, sans-serif !important;
        print-color-adjust: exact;
      }
      main :is(h1,h2,h3,h4,h5,h6) {
        break-after: avoid; break-inside: avoid;
        margin: 6pt 0 3pt !important; font: bold 13pt/1.1 Arial, sans-serif !important;
        color: #17365d !important;
      }
      main > h1 { text-align: center; margin: 0 !important; font-size: 16pt !important; }
      main img { max-width: 100%; height: auto; }
      main :is(.highlighter-rouge, .highlight, pre, tr, figure) { break-inside: avoid; }
      main pre, main .highlight > pre, main pre code {
        font: ${Number(codeSize)}pt/1.16 Consolas, monospace !important;
        white-space: pre-wrap !important; overflow-wrap: anywhere;
        overflow: visible !important; max-height: none !important;
        background: white !important; border: none !important;
        margin: 0 !important; padding: 0 !important;
      }
      body main pre code, body main pre code span { color: #111 !important; }
      body main pre code :is(.k,.kt,.kd,.kc) { color: #003c99 !important; }
      body main pre code :is(.c1,.cm,.c) { color: #165e37 !important; }
    ` });
    await page.evaluate(() => Promise.all([
      document.fonts.ready,
      ...Array.from(document.images, img => img.decode().catch(() => {}))
    ]));
    const pdf = await page.pdf({ preferCSSPageSize: true, printBackground: true });
    const temp = output + '.' + require('node:crypto').randomUUID() + '.tmp';
    fs.writeFileSync(temp, pdf, { flag: 'wx' });
    try {
      fs.renameSync(temp, output);
    } finally {
      if (fs.existsSync(temp)) fs.unlinkSync(temp);
    }
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error.message); process.exitCode = 1; });
'@
$render | & node - $repo $browser $url $pdf $CodeSize @localFiles
if ($LASTEXITCODE -ne 0) { throw "PDF export failed for $MarkdownPath" }
Get-Item -LiteralPath $pdf
