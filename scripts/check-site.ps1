param(
  [string]$SiteRoot = (Join-Path (Split-Path $PSScriptRoot -Parent) '_site')
)

$ErrorActionPreference = 'Stop'
$site = (Resolve-Path -LiteralPath $SiteRoot).Path
$sitePrefix = $site.TrimEnd([IO.Path]::DirectorySeparatorChar) + [IO.Path]::DirectorySeparatorChar
$failures = [System.Collections.Generic.List[string]]::new()
$assetsRoot = Join-Path $site 'assets'
$htmlFiles = @(
  Get-ChildItem -LiteralPath $site -Recurse -File -Filter '*.html' |
    Where-Object { -not $_.FullName.StartsWith($assetsRoot, [System.StringComparison]::OrdinalIgnoreCase) }
)

function Get-RenderedTextEncodingErrors([string]$Html) {
  $body = [regex]::Match($Html, '(?is)<body\b[^>]*>(.*?)</body\s*>').Groups[1].Value
  $body = $body -replace '(?is)<!--.*?-->|<(script|style|template)\b[^>]*>.*?</\1\s*>', ''
  # Separate block text while preserving words split across inline elements.
  $body = $body -replace '(?i)</?(?:p|div|li|h[1-6]|header|nav|main|section|article|footer|dt|dd|pre|br|summary|details)\b', ' $0'
  $body = [System.Net.WebUtility]::HtmlDecode(($body -replace '<(?:[^<>"'']|"[^"]*"|''[^'']*'')+>', ''))
  if ($body.Contains([char]0xFFFD)) {
    'contains a Unicode replacement character (U+FFFD)'
  }

  # Attributes are already removed. Exclude query strings in URLs displayed as text, too.
  $body = $body -replace '(?i)(?:https?://|www\.)[^\s<>?]+\?[^\s<>]*', ''
  $body = $body -replace '(?<![\p{L}\p{N}])(?:/[^\s<>?]*)?\?(?=[\w.%~+-]+=)[^\s<>]*', ''
  $questionMarkCorruption = '\?{2,}|[\p{L}\p{M}\p{N}]+\?[\p{L}\p{M}\p{N}]+|(?:^|[\s(])\?\p{L}+'
  foreach ($match in [regex]::Matches($body, $questionMarkCorruption)) {
    "contains probable question-mark corruption '$($match.Value)'"
  }
}

if ($htmlFiles.Count -ne 9) {
  $failures.Add("Expected 9 rendered HTML pages; found $($htmlFiles.Count).")
}

foreach ($file in $htmlFiles) {
  $relative = $file.FullName.Substring($site.Length + 1)
  $html = Get-Content -Raw -Encoding UTF8 -LiteralPath $file.FullName

  if ($html -notmatch '<!DOCTYPE html>') {
    $failures.Add("${relative}: missing HTML5 doctype.")
  }
  if ($html -notmatch '<meta\s+name="robots"\s+content="index, follow"') {
    $failures.Add("${relative}: production indexing metadata is missing.")
  }
  if ([regex]::Matches($html, '<h1\b', 'IgnoreCase').Count -ne 1) {
    $failures.Add("${relative}: expected exactly one visible h1.")
  }
  if ($html -match 'href="#"') {
    $failures.Add("${relative}: contains an empty placeholder link.")
  }
  foreach ($encodingError in (Get-RenderedTextEncodingErrors $html)) {
    $failures.Add("${relative}: $encodingError.")
  }

  $references = [regex]::Matches($html, '(?:href|src)="([^"]+)"', 'IgnoreCase')
  foreach ($reference in $references) {
    $url = [System.Net.WebUtility]::HtmlDecode($reference.Groups[1].Value)
    if ($url -match '^(?:https?:|mailto:|tel:|data:|javascript:)') {
      continue
    }

    $parts = $url -split '#', 2
    $pathPart = ($parts[0] -split '\?', 2)[0]
    $fragment = if ($parts.Count -gt 1) { $parts[1] } else { '' }

    if ([string]::IsNullOrWhiteSpace($pathPart)) {
      $target = $file.FullName
    } else {
      $decodedPath = [System.Uri]::UnescapeDataString($pathPart).Replace('/', [IO.Path]::DirectorySeparatorChar)
      $target = [IO.Path]::GetFullPath((Join-Path $file.DirectoryName $decodedPath))
      if ($pathPart.EndsWith('/')) {
        $target = Join-Path $target 'index.html'
      }
    }

    if (-not $target.StartsWith($sitePrefix, [System.StringComparison]::OrdinalIgnoreCase)) {
      $failures.Add("${relative}: local reference escapes the rendered site: $url")
      continue
    }
    if (-not (Test-Path -LiteralPath $target -PathType Leaf)) {
      $failures.Add("${relative}: missing local target: $url")
      continue
    }

    if ($fragment -and ([IO.Path]::GetExtension($target) -eq '.html')) {
      $targetHtml = Get-Content -Raw -Encoding UTF8 -LiteralPath $target
      $escapedFragment = [regex]::Escape([System.Uri]::UnescapeDataString($fragment))
      $anchorPattern = '\bid=["'']' + $escapedFragment + '["'']'
      if ($targetHtml -notmatch $anchorPattern) {
        $failures.Add("${relative}: missing anchor target: $url")
      }
    }
  }
}

$domain = 'https://mehmetceylan.org'
$languageChecks = @(
  @{ Path = 'index.html'; Route = '/'; Lang = 'en'; Nav = 'Main navigation'; Home = $true },
  @{ Path = 'tr\index.html'; Route = '/tr/'; Lang = 'tr'; Nav = 'Ana menü'; Home = $true },
  @{ Path = 'es\index.html'; Route = '/es/'; Lang = 'es'; Nav = 'Navegación principal'; Home = $true },
  @{ Path = 'zh\index.html'; Route = '/zh/'; Lang = 'zh-Hans'; Nav = '主导航'; Home = $true },
  @{ Path = 'publications\aeq-pe-elementary\index.html'; Route = '/publications/aeq-pe-elementary/'; Lang = 'en'; Nav = 'Main navigation'; Home = $false },
  @{ Path = 'publications\index.html'; Route = '/publications/'; Lang = 'en'; Nav = 'Main navigation'; Home = $false; List = $true },
  @{ Path = 'tr\publications\index.html'; Route = '/tr/publications/'; Lang = 'tr'; Nav = 'Ana menü'; Home = $false; List = $true },
  @{ Path = 'es\publications\index.html'; Route = '/es/publications/'; Lang = 'es'; Nav = 'Navegación principal'; Home = $false; List = $true },
  @{ Path = 'zh\publications\index.html'; Route = '/zh/publications/'; Lang = 'zh-Hans'; Nav = '主导航'; Home = $false; List = $true }
)
$alternateRoutes = @{ 'en' = '/'; 'tr' = '/tr/'; 'es' = '/es/'; 'zh-Hans' = '/zh/'; 'x-default' = '/' }

foreach ($check in $languageChecks) {
  $html = Get-Content -Raw -Encoding UTF8 -LiteralPath (Join-Path $site $check.Path)
  if ($html -notmatch ('<html\s+lang="{0}"' -f [regex]::Escape($check.Lang))) {
    $failures.Add("$($check.Path): expected html lang '$($check.Lang)'.")
  }
  if ($html -notmatch ('<nav class="site-nav" aria-label="{0}"' -f [regex]::Escape($check.Nav))) {
    $failures.Add("$($check.Path): expected localized navigation label '$($check.Nav)'.")
  }
  $expectedUrl = [regex]::Escape($domain + $check.Route)
  if ($html -notmatch ('<link rel="canonical" href="{0}">' -f $expectedUrl) -or
      $html -notmatch ('<meta property="og:url" content="{0}">' -f $expectedUrl)) {
    $failures.Add("$($check.Path): canonical or Open Graph URL mismatch.")
  }
  if ($html -notmatch '<title>[^<]+</title>' -or $html -notmatch '<meta name="description" content="[^"]+">' -or
      $html -notmatch '<a class="skip" href="#main">[^<]+</a>' -or $html -notmatch '<main id="main" tabindex="-1">') {
    $failures.Add("$($check.Path): missing metadata or keyboard skip target.")
  }
  $structuredData = [regex]::Match($html, '(?s)<script type="application/ld\+json">\s*(.*?)\s*</script>')
  try {
    $json = $structuredData.Groups[1].Value | ConvertFrom-Json
    $expectedType = if ($check.Home) { 'Person' } else { 'WebPage' }
    if ($json.'@type' -ne $expectedType) { throw "Expected $expectedType." }
  } catch {
    $failures.Add("$($check.Path): invalid or missing structured data.")
  }
  $image = [regex]::Match($html, '<meta property="og:image" content="https://mehmetceylan\.org/([^"]+)">')
  if (!$image.Success -or !(Test-Path -LiteralPath (Join-Path $site $image.Groups[1].Value) -PathType Leaf)) {
    $failures.Add("$($check.Path): missing local Open Graph image.")
  }
  $alternateCount = [regex]::Matches($html, 'rel="alternate"\s+hreflang=').Count
  $expectedAlternates = if ($check.Home -or $check.List) { $alternateRoutes.Count } else { 0 }
  if ($alternateCount -ne $expectedAlternates) {
    $failures.Add("$($check.Path): expected $expectedAlternates hreflang alternates; found $alternateCount.")
  }
  if ($check.Home) {
    foreach ($language in $alternateRoutes.Keys) {
      $target = [regex]::Escape($domain + $alternateRoutes[$language])
      if ($html -notmatch ('<link rel="alternate" hreflang="{0}" href="{1}">' -f $language, $target)) {
        $failures.Add("$($check.Path): incorrect $language alternate.")
      }
    }
    foreach ($section in 'research','featured','resources','about') {
      if ($html -notmatch ('<section id="{0}"' -f $section) -or
          $html -notmatch ('<li><a href="#{0}">' -f $section)) {
        $failures.Add("$($check.Path): missing section or navigation link for $section.")
      }
    }
    foreach ($identifier in '10.21449/ijate.1730488','10.25307/jssr.1416025','10.1016/j.lmot.2026.102300','10.15390/ES.2025.2575','10.18122/ijpah.4.1.2.boisestate','href="publications/"','5005173#page=15','3644916#page=17','https://osf.io/85q9w/','https://creativecommons.org/licenses/by/4.0/') {
      if (!$html.Contains($identifier)) {
        $failures.Add("$($check.Path): missing publication or license reference $identifier.")
      }
    }
  }
}

foreach ($check in ($languageChecks | Where-Object { $_.List })) {
  $html = Get-Content -Raw -Encoding UTF8 -LiteralPath (Join-Path $site $check.Path)
  $records = [regex]::Matches($html, 'class="secondary-publication publication-record"').Count
  if ($records -ne 16) { $failures.Add("$($check.Path): expected 16 publication records; found $records.") }
  if ($html.Contains('42gh5')) { $failures.Add("$($check.Path): links an unpublished OSF project.") }
}

$publication = Get-Content -Raw -Encoding UTF8 -LiteralPath (Join-Path $site 'publications\aeq-pe-elementary\index.html')
$requiredOrder = @('class="pub-head"', 'class="rail-quick"', 'class="pub-brief"', 'class="rail-more"', 'class="pub-body"')
$lastIndex = -1
foreach ($marker in $requiredOrder) {
  $currentIndex = $publication.IndexOf($marker, [System.StringComparison]::Ordinal)
  if ($currentIndex -le $lastIndex) {
    $failures.Add("Publication page content order is incorrect at $marker.")
  }
  $lastIndex = $currentIndex
}
foreach ($anchor in 'cite','data') {
  if ($publication -notmatch ('href="#{0}"' -f $anchor) -or $publication -notmatch ('id="{0}"' -f $anchor)) {
    $failures.Add("Publication page is missing the $anchor action or target.")
  }
}

$robots = Get-Content -Raw -Encoding UTF8 -LiteralPath (Join-Path $site 'robots.txt')
if ($robots -match '(?m)^Disallow:\s*/\s*$') {
  $failures.Add('robots.txt still blocks production crawling.')
}
if ($robots -notmatch '(?m)^Allow:\s*/\s*$') {
  $failures.Add('robots.txt does not allow production crawling.')
}
if ($robots -notmatch '(?m)^Sitemap:\s*https://mehmetceylan\.org/sitemap\.xml\s*$') {
  $failures.Add('robots.txt does not advertise the production sitemap.')
}
$sitemapPaths = @(Select-Xml -Path (Join-Path $site 'sitemap.xml') -XPath '//*[local-name()="loc"]' |
    ForEach-Object { $_.Node.InnerText -replace 'index\.html$', '' })
$canonicalPaths = @($languageChecks | ForEach-Object { $domain + $_.Route })
if (Compare-Object -ReferenceObject $canonicalPaths -DifferenceObject $sitemapPaths) {
  $failures.Add('Sitemap routes do not match the canonical pages.')
}

if ($failures.Count -gt 0) {
  Write-Host 'Site checks failed:' -ForegroundColor Red
  $failures | ForEach-Object { Write-Host "- $_" -ForegroundColor Red }
  exit 1
}

Write-Host "All checks passed: $($htmlFiles.Count) pages, rendered text encoding, local files and anchors, localized navigation, metadata, sitemap, DOI and resource links, publication content order."
