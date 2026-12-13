(function () {
  'use strict';

  const key = 'lesson-language-preference';
  const fallbacks = { ru: ['ru', 'en', 'he'], en: ['en', 'he'], he: ['he'] };
  const data = JSON.parse(document.getElementById('lesson-language-data').textContent);
  const versions = data.versions;
  const location = new URL(window.location.href);
  const override = location.searchParams.get('lang');
  const explicit = Object.hasOwn(fallbacks, override) ? override : null;
  let preference = null;
  try { preference = window.localStorage.getItem(key); } catch (_) { /* Private browser mode. */ }
  if (!Object.hasOwn(fallbacks, preference)) preference = null;

  function resolve(language) {
    return (fallbacks[language] || []).find(candidate => versions[candidate]);
  }

  // A translated film can be available even when the written lesson has one version.
  function setPlayerLanguage(players, language) {
    players.forEach(function (player) {
      const frame = player.querySelector('iframe');
      const link = player.querySelector('a');
      const url = new URL(frame.src);
      if (url.searchParams.get('lang') !== language) {
        url.searchParams.set('lang', language);
        frame.src = url.href;
      }
      if (link && link.href !== url.href) link.href = url.href;
    });
  }

  function navigate(language, manual) {
    const targetLanguage = resolve(language);
    if (!targetLanguage) return;
    const target = new URL(versions[targetLanguage], location.origin);
    target.search = location.search;
    // Preserve the current fragment if another script or the reader changed it.
    target.hash = new URL(window.location.href).hash;
    // A selector change cancels a one-page override. In browsers that cannot
    // persist preference, keep the choice for this navigation via the URL.
    if (manual) {
      target.searchParams.delete('lang');
      try { window.localStorage.setItem(key, language); }
      catch (_) { target.searchParams.set('lang', language); }
    }
    if (target.href !== window.location.href) window.location.replace(target.href);
  }

  if (explicit || preference) navigate(explicit || preference, false);

  document.addEventListener('DOMContentLoaded', function () {
    const selector = document.getElementById('lesson-language-preference');
    const players = document.querySelectorAll('.lesson-player');
    if (players.length) setPlayerLanguage(players, explicit || preference || data.language);
    if (selector) {
      selector.closest('li').hidden = false;
      selector.value = (players.length && explicit) || preference || data.language;
      selector.addEventListener('change', function () {
        preference = selector.value;
        // Store even on untranslated pages so later lessons can use the choice.
        try { window.localStorage.setItem(key, preference); } catch (_) { /* URL fallback below. */ }
        if (players.length) {
          setPlayerLanguage(players, preference);
          if (!resolve(preference) && location.searchParams.has('lang')) {
            location.searchParams.delete('lang');
            window.history.replaceState(window.history.state, '', location.href);
          }
        }
        navigate(preference, true);
        showFallback();
      });
    }
    showFallback();
  });

  function showFallback() {
    const note = document.getElementById('lesson-language-fallback');
    const desired = explicit || preference;
    if (!note || !desired || !resolve(desired) || versions[desired]) {
      if (note) note.hidden = true;
      return;
    }
    const messages = {
      ru: 'Перевода на русский пока нет. Показана доступная версия: ' +
        (resolve(desired) === 'en' ? 'English.' : 'עברית.'),
      en: 'An English translation is not available yet. Showing עברית.'
    };
    note.textContent = messages[desired] || '';
    note.lang = desired;
    note.dir = desired === 'he' ? 'rtl' : 'ltr';
    note.hidden = !note.textContent;
  }
}());
