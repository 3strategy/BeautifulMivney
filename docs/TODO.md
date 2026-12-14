# Mivney technology TODO

Reviewed 14 December 2026 against BeautifulYesodot. Keep the course content, menu choices and branding local. Roll out one behavior change at a time and allow classroom feedback before the next change.

## Deployment follow-up

- [x] Enable HTTPS enforcement in GitHub Pages. The HTTP homepage and inheritance lesson redirect to HTTPS and preserve the course query.
- [ ] Confirm the first run of the new `verify` job after the workflow reaches GitHub. Check that the lab canonical URL now uses HTTPS. The job compares 24 responses with the files hashed immediately before upload, allowing one cache lifetime for refresh. If it fails, inspect the URL, encoding and byte count, then rerun verification separately from deployment.
- [ ] Align the sibling workflows on the Mivney action versions in the Yesodot phase. Preserve Mivney’s separate MDX build and each site’s own lab and lesson probes.
- [ ] Exclude `test-results/` from Jekyll as Yesodot does. Review the other published test and tooling files before changing exclusions.

## Shared behavior

- [ ] Port configured empty menus together in `_includes/nav.html` and `assets/js/custom-script.js`. Run the skipped empty-menu case in `tests/menu-deep-links.spec.js` and confirm populated menus and shared links still work.
- [ ] Port `expandAllDetails()` and the settings action. Check nested disclosures on desktop and mobile.
- [ ] Include language-version links in `_layouts/post.html` and `_layouts/page-to-print.html`. Verify links on translated pages and hide the controls in print.
- [ ] Coordinate the language selector fix with Yesodot. Start with a regression test for switching narration after the menu has changed. Preserve the current query and fragment while removing only the one-visit language override.
- [ ] Review Russian course and menu styles, index-game direction and translation support in the index and logic games. Test Russian and Hebrew together before porting changes.

## Build and test parity

- [ ] Compare the eight differing shared npm lockfile versions and review whether the standalone React/MDX demo is still needed. Keep the existing build working until its pages have a tested replacement.
- [ ] Adapt Yesodot’s Astro navigation and translation tests to Mivney routes. Repair the stale polymorphism Mermaid test against a diagram that exists, and investigate the three Edge swipe failures separately from Chromium.
- [ ] Review whether the Yesodot chess and Wi-Fi widgets have Mivney lessons that need them. Keep course-only assets with the course that uses them.

**PDF.js decision** — Continue using [Yesodot’s shared viewer](https://xn--7dbdbn4b5c.xn--eebf2b.com/assets/pdfjs/web/viewer2.html) with the encoded source URL and a direct PDF fallback. Keep a single hosted copy on Yesodot.

Related work is tracked in [Yesodot’s TODO](https://github.com/3strategy/BeautifulYesodot/blob/main/docs/TODO.md).
