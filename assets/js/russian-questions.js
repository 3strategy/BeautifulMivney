// The static links work in Hebrew even if Yesodot is offline or still deploying.
(async function () {
  const origin = new URL('https://יסודות.שלי.com').origin;
  try {
    const response = await fetch(origin + '/bagruyot/russian-questions.json');
    if (!response.ok) return;
    const available = new Set(await response.json());
    for (const link of document.querySelectorAll('main table a[href]')) {
      if (link.origin !== origin || !/^\/bagruyot\/[^/]+\/q\d+(?:java)?\.pdf$/.test(link.pathname)) continue;
      const path = link.pathname.replace('/q', '/RUS/q');
      if (!available.has(path)) continue;
      // Hebrew page offsets can point past the end of the Russian split.
      link.hash = '';
      link.pathname = path;
      link.hreflang = 'ru';
      link.append(' РУС');
    }
  } catch {
    // Network errors and invalid manifests leave the original links intact.
  }
}());
