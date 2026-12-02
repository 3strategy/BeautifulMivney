---
layout: page
title: "03d אתר Jekyll בעברית מפרומפט אחד"
subtitle: "Codex בונה בתיקיית WSL, בודק בדפדפן ומפרסם ל־GitHub Pages"
tags: [agentic, github-pages, jekyll, wsl, rtl]
lang: he
---

פותחים תיקייה ריקה ב־WSL ונותנים ל־Codex להקים בה אתר קטן לחומרי לימוד. בהדגמה נראה איך דף Markdown הופך לשיעור שאפשר לבדוק בדפדפן ולשלוח לתלמידים כקישור.

Codex יוצר את המאגר, ו־Jekyll טוען את העיצוב של Minimal Mistakes דרך ההגדרה `remote_theme`. ההגדרה `direction: rtl` מפעילה את התמיכה המובנית של התבנית בכתיבה מימין לשמאל. דפי השיעור נשמרים במאגר של המורה. [התקנה של Minimal Mistakes כתֵמה מרוחקת](https://mmistakes.github.io/minimal-mistakes/docs/quick-start-guide/#remote-theme-method) · [הגדרת כיוון הכתיבה](https://mmistakes.github.io/minimal-mistakes/docs/configuration/#site-direction)

## לפני שמדביקים את הפרומפט

1. פתחו ב־Codex תיקייה ריקה שנמצאת במערכת הקבצים של Ubuntu, למשל `~/repos/hebrew-jekyll-demo`. ב־Codex בחרו **Sol 6.2** אם הוא זמין לכם.
2. החליפו את `YOUR_GITHUB_USER` בשם המשתמש שלכם ב־GitHub ובחרו שם למאגר חדש. הפרומפט יוצר מאגר ציבורי ומפרסם בו אתר עם תוכן דמה.
3. בסיום פתחו את הקישור הציבורי, עברו מדף הבית לשיעור ובדקו את העברית ואת דוגמת הקוד.

בהדגמה כדאי להשתמש במחשב שבו Ubuntu, Git, Ruby ו־Bundler כבר עובדים. לפרסום דרושה גם התחברות ל־GitHub מתוך WSL. במחשב חדש ייתכן שתידרש התקנה ראשונית או התחברות. מי שנתקע בשלב הזה יכול להתחיל ממסלול הפרסום של [03b]({{ '/agentic/03b-1shot-github-markdown-site' | relative_url }}) ולחזור לתצוגה המקומית בהמשך. [מיקום קבצים ב־WSL](https://learn.microsoft.com/en-us/windows/wsl/filesystems)

## הפרומפט ל־Codex

<div markdown="1" class="english">

```text
GITHUB_REPO = YOUR_GITHUB_USER/hebrew-jekyll-demo

Build and publish a small Hebrew Jekyll teaching site from this empty folder
inside the WSL Ubuntu filesystem. Confirm the workspace and reuse the installed
toolchain. Set up the project's dependencies with Bundler and commit the lockfile.

Use remote_theme: mmistakes/minimal-mistakes@4.28.1 with jekyll-remote-theme
and jekyll-include-cache. Set locale: he and direction: rtl in _config.yml
to use the theme's built-in RTL support. Create a Hebrew homepage, two linked
Markdown lessons with fictional content, and a short README for editing and
previewing. Include a table and a mixed Hebrew/code example. Keep English
passages, URLs, inline commands, and code blocks LTR, adding small overrides
only where the rendered result needs them.

I authorize you to create the named public repo in my authenticated personal
GitHub account, commit and push main, and configure GitHub Pages with Actions.
Check that the owner matches and the repo name is unused. Use the Pages project
base path so navigation and assets work on both localhost and the published site.

Build and preview locally with bundle exec jekyll serve. Check the layout,
navigation, and mixed-direction content on desktop and mobile. Publish, watch
the Actions run, and open the public homepage and a lesson via the menu. When
a build, deployment, link, or layout check fails, diagnose it, fix it, and
rerun the affected checks. Push fixes and verify the live result again. Report
the local, repo, and public URLs and any checks you could not run. If blocked
by something you cannot resolve, give the exact blocker and action I need to take.
```

</div>

## שינוי ראשון עם Codex

בקשו מ־Codex להוסיף שאלת תרגול לשיעור ולשנות את הכותרת שמופיעה בתפריט. רעננו את התצוגה המקומית ובדקו שהעברית, הקוד והניווט עדיין נראים כמו שצריך. כך אפשר לבדוק שינוי אמיתי יחד לפני שמעלים אותו לאתר של התלמידים.
