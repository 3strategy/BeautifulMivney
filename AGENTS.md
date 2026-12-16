# AGENTS Context Map

## Quick WSL locations

- BeautifulMivney: `/home/stra/repos/BeautifulMivney`
- BeautifulYesodot: `/home/stra/repos/BeautifulYesodot`
- mathBeautifulFork: `/home/stra/sites/mathBeautifulFork`

## Current project

- Repo (WSL): `/home/stra/repos/BeautifulMivney`
- Repo (Windows): `\\wsl.localhost\Ubuntu\home\stra\repos\BeautifulMivney`
- Android lesson pages live mainly under: `/home/stra/repos/BeautifulMivney/android/projectSteps`
- Bagrut assets used by pages in this repo: `/home/stra/repos/BeautifulMivney/bagruyot`

## Android curriculum map and project-audit sidekick

Use these three artifacts together when answering curriculum questions or evaluating another Android
project. They answer different questions and must not be treated as interchangeable:

| Question | Canonical first look | Meaning |
|:---|:---|:---|
| Where is an Android topic taught? | `android/topics-index.md` | Student-facing coverage matrix with links and teaching depth. |
| What important teaching is still missing or shallow? | `android/not-yet-covered.md` | Desired curriculum and prioritized gaps, including the external-evaluation rubric calibration. |
| Which concepts appear in an Android Studio project? | `.agents/skills/android-project-concept-audit/` | Read-only static scan with file-and-line evidence; this is code presence, not proof of teaching quality or correct behavior. |

When a lesson is added or substantially enriched, update `android/topics-index.md` and reconsider any
affected row in `android/not-yet-covered.md`. For a new teaching project, use the audit report only to
seed investigation; add coverage claims and links after confirming that student-facing material
actually teaches, exercises, and verifies the concept.

The three main teaching chains map to their completed companion projects as follows:

| Teaching chain | Lesson source | Completed-project source of truth | Main topic arc |
|:---|:---|:---|:---|
| TicTacMenu | `android/projectSteps` (especially `013` onward) | `C:\Users\3stra\AndroidStudioProjects\TicTacMenu` | Activities, menus, Fragments, model separation, View Binding, authentication, Firebase RTDB and multiplayer state. |
| CollectCircles | `android/CollectCircles` | `C:\Users\3stra\AndroidStudioProjects\CollectCircles` | Custom View/Canvas, touch and geometry, persistence, notifications/FCM, animation, JSON and WorkManager. |
| Requery | `android/sqlite` | `C:\Users\3stra\AndroidStudioProjects\sqlrequery` | Entities, relationships, schema migration, typed JOINs, RecyclerView and rating CRUD. The sibling `sqlrequeryRailway` adds Java hosting and Retrofit. |

When asked to analyze what an existing or future Android project contains, use the
`android-project-concept-audit` skill as the first pass before diving into the code. Run its scanner
against the requested project, inspect the cited evidence for relevant positives, and only then read
the surrounding source, build, or run the app as the question requires. A **Present** result is a clue,
not proof that the feature works or is meaningfully used; **Not detected** is not proof of absence.

From PowerShell, the direct form is:

```powershell
powershell.exe -NoProfile -ExecutionPolicy Bypass -File `
  '<repo-root>\.agents\skills\android-project-concept-audit\scripts\Invoke-AndroidConceptAudit.ps1' `
  -ProjectPath 'C:\path\to\AndroidProject' `
  -OutputFormat Markdown `
  -EvidenceLimit 3
```

Use `Table` for a quick terminal view, `Markdown` for a report, or `Json` for further processing.
The process-scoped execution-policy bypass is intentional for an unsigned script reached through a
WSL UNC path; it does not change machine or user policy. If detector patterns change, run
`scripts/Test-AndroidConceptAudit.ps1`, whose assertions cover known present and missing concepts in
TicTacMenu, CollectCircles, and `sqlrequery`.

Keep the repository-local skill as the canonical copy for now; it already accepts any Gradle Android
project through `-ProjectPath`. Do not create divergent copies in other teaching repositories. If a
second curriculum begins depending on it or it needs independent versioning/releases, prefer moving
it to one separately tracked tool project and referencing/installing that single source from here.

## Main Android codebase (source app for many tutorials)

- Android Studio project (Windows): `C:\Users\3stra\AndroidStudioProjects\TicTacMenu`
- Android Studio project (WSL mount): `/mnt/c/Users/3stra/AndroidStudioProjects/TicTacMenu`
- Use this repo for real code truth when markdown tutorials reference:
  - `MainActivity`, `Main2Activity`
  - `MenuActivity`
  - `menu_drawer.xml` / `drawer_menu.xml`
  - `AndroidManifest.xml`

## SQLite/Requery Android tutorial series

- Tutorial plans and future lesson pages live under:
  - WSL: `/home/stra/repos/BeautifulMivney/android/sqlite`
  - Windows: `\\wsl.localhost\Ubuntu\home\stra\repos\BeautifulMivney\android\sqlite`
- Completed compact reference project (final source of truth):
  - Windows: `C:\Users\3stra\AndroidStudioProjects\sqlrequery`
  - WSL mount: `/mnt/c/Users/3stra/AndroidStudioProjects/sqlrequery`
- Manual step-by-step progress twin (student/tutorial validation state):
  - Windows: `C:\Users\3stra\AndroidStudioProjects\sqlrequerySteps2`
  - WSL mount: `/mnt/c/Users/3stra/AndroidStudioProjects/sqlrequerySteps2`
  - This is the Git-tracked Empty Views baseline and the authoritative project for implementing
    and validating each hypothetical tutorial transition.
- Earlier untracked validation attempt (not authoritative for diffs):
  - Windows: `C:\Users\3stra\AndroidStudioProjects\sqlrequerySteps`
  - WSL mount: `/mnt/c/Users/3stra/AndroidStudioProjects/sqlrequerySteps`
- These Android projects deliberately use the identical `com.example.sqlrequery` package,
  namespace, and application ID. Installing one on a device/emulator replaces the other, so identify
  the producing project before using runtime behavior or app data as evidence.
- Use `sqlrequery` to determine the intended final Java/XML/Requery implementation. Use
  `sqlrequerySteps2` to determine what a student should have at the current mini-tutorial boundary;
  do not expect it to contain concepts from later steps.
- Preserve the manual validation state in `sqlrequerySteps2`. Do not copy the completed project over
  it or advance it unless the repository owner explicitly asks to apply, validate, or repair a
  particular step.
- In the Requery step series, preserve the Empty Views template's `test` and `androidTest` source
  sets, test runner, JUnit/Espresso dependencies, and their version-catalog entries unchanged. They
  are omitted from the student-facing walkthrough because they are unrelated, not deleted from the
  project. The same distinction applies to other untouched template infrastructure.
- The four original local lessons are followed by 04B (edit a rating and save an offline checkpoint).
  Use `C:\Users\3stra\AndroidStudioProjects\sqlrequeryRailway` as the 05–06 hosted reference.
  Use a new dedicated Android Railway project, never the Taba project or its volume. The 05 starter
  omits the two student routes in Server.java. The 06 ZIP supplies only Api.java and Screen.java
  plus the license. Retest both archives after editing their source. Teacher notes and LessonStudio
  scripts live under `android/sqlite/_teacher`.
- The core series has four runnable mini-tutorials. Each ends with working, observable
  functionality rather than setup alone: Student end to end; the rated relationship via navigation;
  the typed INNER JOIN together with all three interactive inserts; then a RecyclerView whose
  Delete action removes one Watching by its composite key and survives restart.
- When tutorial instructions and the manual twin disagree, diagnose the exact transition first.
  Update the lesson when a reasonable reading produces a broken state; modify either Android project
  only when the repository owner explicitly includes that project in the requested edit scope.

## Sandbox-first Android workflow (important)

- Sandbox project (Windows): `C:\Users\3stra\AndroidStudioProjects\TicTacToeSignalR`
- Sandbox project (WSL mount): `/mnt/c/Users/3stra/AndroidStudioProjects/TicTacToeSignalR`
- Purpose:
  - Use this project as a "go wild" sandbox for fast experimentation / vibe-coding.
  - After a flow works, write/refresh the tutorial in this Jekyll repo.
  - Then apply the documented steps on `TicTacMenu` as a controlled validation path with more granular commit phases.
- This pattern is reusable for future tutorial series even when the concrete project names change.

## Sibling Jekyll projects

- BeautifulYesodot:
  - WSL: `/home/stra/repos/BeautifulYesodot`
  - Windows: `\\wsl.localhost\Ubuntu\home\stra\repos\BeautifulYesodot`
  - Useful as style/reference baseline for lesson summaries and timestamped YouTube links.

- mathBeautifulFork:
  - WSL: `/home/stra/sites/mathBeautifulFork`
  - Windows: `\\wsl.localhost\Ubuntu\home\stra\sites\mathBeautifulFork`

## Shared tooling / broader workflow

- `bag_splitter` (shared utility for splitting/organizing bagrut PDFs used by multiple content repos):
  - WSL: `/home/stra/repos/bag_splitter`
  - Typical related outputs are consumed by:
    - `/home/stra/repos/BeautifulMivney/bagruyot`
    - `/home/stra/repos/BeautifulYesodot/bagruyot`

## Cross-filesystem access fallback (important)

- When direct PowerShell access to sibling repos or `/mnt/c/...` paths fails with permission/IO errors, use direct WSL shell commands instead.
- Preferred pattern:
  - `wsl bash -lc "ls /mnt/c/Users/3stra/AndroidStudioProjects/Presence"`
  - `wsl bash -lc "sed -n '1,200p' /mnt/c/Users/3stra/AndroidStudioProjects/TasksONAlbertsFB/app/src/main/java/com/example/tasks/FBRef.java"`
  - `wsl bash -lc "find /mnt/c/Users/3stra/AndroidStudioProjects -name FBRef.java"`
- This fallback should be used for read/search operations across sibling projects when UNC or mounted-path access is blocked from the current shell context.

## WSL login-shell commands (important)

- When a command depends on the user's interactive Ubuntu shell environment or PATH setup, prefer:
  - `wsl.exe -d Ubuntu bash -lic "<command>"`
- This is especially important for Ruby/Bundler/Jekyll commands, because plain `wsl bash -lc` may not expose `bundle` even when it works in the Ubuntu terminal UI.
- Preferred Jekyll pattern for this repo:
  - `wsl.exe -d Ubuntu bash -lic "cd /home/stra/repos/BeautifulMivney && bundle exec jekyll build"`
  - `wsl.exe -d Ubuntu bash -lic "cd /home/stra/repos/BeautifulMivney && bundle exec jekyll serve --port 4000"`
- If port `4000` is already in use, try another explicit port such as `4001`.
- Practical rule:
  - Use `wsl bash -lc` for simple read/search filesystem operations.
  - Use `wsl.exe -d Ubuntu bash -lic` for commands that rely on shell init files, gem-installed binaries, or project dev environments.

## RTDB reference projects (guidance, not strict lock-in)

- Principle:
  - These projects are reference points for Firebase RTDB flows.
  - Prefer better current practice when found; references can be diverged from intentionally.

- Albert's Tasks (instructor baseline):
  - Windows: `C:\Users\3stra\AndroidStudioProjects\TasksONAlbertsFB`
  - WSL mount: `/mnt/c/Users/3stra/AndroidStudioProjects/TasksONAlbertsFB`
  - Notes: local clone exists; upstream public repo may also be consulted. This clone does not contain your own commit history.

- Presence (private evolved tasks / attendance / same RTDB as CodeClassroom):
  - Windows: `C:\Users\3stra\AndroidStudioProjects\Presence`
  - WSL mount: `/mnt/c/Users/3stra/AndroidStudioProjects/Presence`
  - Privacy rule: private project; do not expose code/content/links outside authorized local work context.

- Nick's FinalProj (contains important long-range tutorial candidates):
  - Windows: `C:\Users\3stra\StudioProjects\FinalProj`
  - WSL mount: `/mnt/c/Users/3stra/StudioProjects/FinalProj`
  - Notes: year-long collaborative project; includes substantial material for future tutorials. Some parts were authored by Nick or his school teacher; your main contribution focus there is algorithmic support (especially backgammon rules).

## Practical cross-repo workflow note

- For Android tutorials in this Jekyll repo:
  1. Prototype and de-risk in sandbox (`TicTacToeSignalR`) first.
  2. Translate into tutorial markdown under `android/projectSteps`.
  3. Apply and validate on `TicTacMenu` with controlled commit phases.
  4. Keep terminology consistent across BeautifulMivney and BeautifulYesodot when lessons are parallel.

## Questionnaire location convention

- Interactive questionnaires in BeautifulMivney now live under:
  - `/home/stra/repos/BeautifulMivney/interactive`
- When creating new questionnaire pages, prefer `interactive/*.md` rather than placing them under `oop/`.
- Keep `_config.yml` menu links for questionnaires pointed at `/interactive/...`.
- Pages under `interactive/` use the repo's wide-page mode (`full-width: true`) by default so questionnaires can use most of the screen width without presentation scaling.
- If a specific interactive page should go back to normal centered width, override it in front matter with `full-width: false`.
- For safety on pages that must stay wide even if moved later, it is fine to also set `full-width: true` explicitly in the page front matter.
- For question-specific bagrut questionnaires, prefer the pre-split single-question PDF rather than re-extracting from a full exam booklet.
- For bagruyot `381`, the canonical split-question source is the live BeautifulYesodot site and its sibling repo:
  - live URL pattern: `https://יסודות.שלי.com/bagruyot/<exam-id>/qNN.pdf`
  - sibling repo path: `/home/stra/repos/BeautifulYesodot/bagruyot/<exam-id>/qNN.pdf`
- For bagruyot `205` and `271`, the canonical split-question PDFs are stored in this repo under:
  - `/home/stra/repos/BeautifulMivney/bagruyot/<exam-id>/qNN.pdf`
- Prefer embedding the canonical split-question URL/path directly in the questionnaire page instead of duplicating the split PDFs across repos.
- Rationale: keep a single source of truth for split questions so fixes/improvements accumulate in one place over time and questionnaires do not drift from the maintained split source.
- For bagrut-based questionnaires, keep the source question directly visible/linked so students can inspect the original material beside the quiz.
- Prefer embedding the source via the hosted PDF.js `viewer2.html` inside an `<object>` rather than pointing the `<object>` directly at the PDF.
- Use the viewer URL pattern `https://יסודות.שלי.com/assets/pdfjs/web/viewer2.html?file=<encoded-pdf-url>` with the PDF URL percent-encoded for the `file` query parameter.
- In that pattern, the `<object>` should use `type="text/html"` and the fallback content should include both a direct `viewer2` link and a direct PDF link.
- When the source question and the interactive quiz should be visible together, use the `two-columns` pattern with the PDF/source on the left and the quiz on the right.
- Important in this repo's RTL layout: inside `two-columns`, the first child renders on the right and the second child renders on the left.
- Therefore, for `quiz right / PDF left`, place the quiz as the first column and the PDF/source as the second column.
- If the side-by-side layout causes the question to start too low, prefer splitting the questionnaire rendering:
  - put the intro note / given code / questionnaire header above the two columns
  - render only the live question card inside the quiz column
  - keep ordinary single-column questionnaires on the default single `quiz-root` mount
- Shared split-render pattern:
  - add `quiz-header-root`, `quiz-main-root`, and a host `quiz-root`
  - call `window.renderQuestionnaire({ mountId: "quiz-root", headerMountId: "quiz-header-root", mainMountId: "quiz-main-root", ... })`
- Answer layout convention:
  - treat answer-grid layout as shared renderer behavior, not page-local CSS, unless a page has a truly unique visual requirement
  - `assets/js/questionnaire.js` supports per-question `answerColumns: 1` for long answer options that should be shown one below the other
  - prefer setting `answerColumns: 1` on the specific long-answer question objects rather than copying custom grid CSS into each page
  - important for split-render pages: the visible live question card is rendered into `quiz-main-root` via portals, so selectors that only target `#quiz-root .quiz-answers-grid` or `#quiz-root .quiz-answer-*` do not affect the live answers
  - therefore, do not rely on `#quiz-root`-scoped page CSS for answer-button layout on split questionnaires; use the shared questionnaire CSS/JS instead
  - practical rule: default to the shared 2-column answer grid, and switch only the long-text questions to `answerColumns: 1`
- Efficient questionnaire workflow:
  - start from a recent questionnaire page such as `interactive/02questionnaire2022q17.md` or another split-render page and reuse the structure
  - inspect/extract the split PDF text with Python `pypdf` when needed rather than working from the full exam booklet
  - in the intro note, explicitly say which section each cluster of quiz questions assumes
  - when a bagrut question has unrelated subparts, keep the questionnaire grouped in the same order as the PDF before adding any summary/synthesis question
  - for specific-question pages, keep the source visible via the split layout instead of paraphrasing the whole prompt into markdown
  - after creating/updating a questionnaire, add the `_config.yml` nav link and run `wsl.exe -d Ubuntu bash -lic "cd /home/stra/repos/BeautifulMivney && bundle exec jekyll build"`
- Reusable questionnaire pattern:

```html
{: .box-note}
...intro note and given declarations...

<div id="quiz-header-root"></div>
<div id="quiz-root"></div>

<div class="two-columns questionnaire-source-layout">
<div markdown="1" class="column">

<div id="quiz-main-root"></div>
</div>
<div markdown="1" class="column">

{: .box-note}
מקור השאלה:
[PDF]({{ '/bagruyot/example.pdf' | relative_url }}#page=1)

<object
  class="questionnaire-source-viewer"
  data="https://xn--7dbdbn4b5c.xn--eebf2b.com/assets/pdfjs/web/viewer2.html?file=https%3A%2F%2Fxn--7dbdbn4b5c.xn--eebf2b.com%2Fbagruyot%2Fexample.pdf"
  type="text/html">
  <p>
    אם התצוגה לא נטענת בתוך הדף, פתחו את
    <a href="https://xn--7dbdbn4b5c.xn--eebf2b.com/assets/pdfjs/web/viewer2.html?file=https%3A%2F%2Fxn--7dbdbn4b5c.xn--eebf2b.com%2Fbagruyot%2Fexample.pdf" target="_blank" rel="noopener">viewer2</a>
    או את
    <a href="{{ '/bagruyot/example.pdf' | relative_url }}">ה-PDF</a>.
  </p>
</object>

</div>
</div>
```

## CollectCircles tutorial rules

- The CollectCircles Android tutorial lives under `android/CollectCircles`.
- The completed reference implementation is the Java/XML project at:
  - Windows: `C:\Users\3stra\AndroidStudioProjects\CollectCircles`
  - WSL mount: `/mnt/c/Users/3stra/AndroidStudioProjects/CollectCircles`
- The repository owner validates the tutorial sequentially by applying its instructions
  as a student would in a separate project:
  - Windows: `C:\Users\3stra\AndroidStudioProjects\CollectCirclesT`
  - WSL mount: `/mnt/c/Users/3stra/AndroidStudioProjects/CollectCirclesT`
- When investigating a CollectCircles tutorial issue, treat `CollectCirclesT` as the
  student's current lesson state and `CollectCircles` as the completed source of truth.
  Read the reported lesson and crash/build output, inspect the exact student code around
  the first relevant stack frame, and compare only the lesson-relevant files and concepts;
  do not expect the validation project to contain features from later chapters.
- Preserve the step-by-step validation state in `CollectCirclesT`: diagnose first and do
  not copy the completed reference project over it or implement later-lesson code. Edit
  `CollectCirclesT` only when the repository owner explicitly asks for the student project
  to be fixed.
- If the student followed a reasonable reading of the lesson but reached a broken state,
  update the tutorial with clearer placement/context or a missing step, then validate the
  documented transition against `CollectCirclesT`. If the lesson already states the needed
  action, identify the exact missed instruction and consider a small warning only when it
  would prevent a likely recurring mistake.
- Write each chapter as the transition from the preceding runnable Android state, not
  as a disconnected full-project dump.
- Use Java, XML layouts, View Binding, and Android-native concepts; do not mechanically
  translate .NET MAUI APIs or teach Jetpack Compose in this series.
- Describe file locations as they appear in Android Studio's **Android** view. Use paths
  such as `app > kotlin+java > com.example.collectcircles`, `app > res > layout`,
  `app > manifests`, and `Gradle Scripts`; do not present `app/src/main/...` paths as
  student navigation instructions. For root files hidden from Android view, use
  **Search Everywhere** or another direct opening instruction instead of switching the
  tutorial to Project view.
- Prefer clear high-school teaching code over extra abstractions. Explain why important
  choices are made without commenting every obvious line.
- Simple source comments may be in Hebrew. Keep comments with substantial inline code,
  syntax, API names, or code-like expressions in English when that avoids RTL/LTR
  corruption.
- In Android Studio tutorials, document constructors and methods with Java's Javadoc
  form (`/** ... */`) immediately above the declaration, so Android Studio exposes the
  documentation to callers in code completion and Quick Documentation. The Javadoc may
  be written in Hebrew or English. Add useful `@param`, `@return`, and `@throws` tags when
  applicable; reserve ordinary `//` comments for implementation details inside the method.
  Keep the documentation purposeful and do not comment every obvious line.
- Preserve and explicitly explain the geometry distinction:
  `distance < r1 + r2` means that two circles overlap, while
  `distance + smallRadius <= targetRadius` means that the smaller circle is fully
  contained by the target.
- Never commit CollectCircles tutorial changes in `BeautifulMivney`; the repository
  owner will commit them.

## Tutorial language/style convention

- Default language direction for this repo should lean Hebrew unless explicitly decided otherwise for a specific page.
- In Markdown tables, right-align every Hebrew/RTL column with the separator `---:`. Do not use
  `:---` for a Hebrew column: under Markdown/Kramdown it explicitly means left alignment. Use
  `:---:` only for a deliberately centered column, and reserve `:---` for a genuinely LTR column.
  For example:

```md
| נושא | הסבר |
|---:|---:|
| ... | ... |
```

  For a mixed table, express each column independently in the separator row; for example:

```md
| הסבר בעברית | API | סטטוס |
|---:|:---|:---:|
| ... | ... | ... |
```

  Prefer these native Markdown markers over `{: .table-*}` attributes. Do not add or retain a
  table class merely to choose a left/right/center alignment combination. When editing an existing
  table whose class serves only that purpose, migrate it gradually to explicit separator markers.
  The markers control horizontal alignment but not Unicode bidirectional direction, so keep or add
  custom CSS only when a concrete rendered case needs `direction`, `unicode-bidi`, or styling that
  the Markdown markers cannot express.
- In Mermaid/plain-text diagram labels for math/modeling content, prefer Unicode superscripts/subscripts such as `aⁱ`, `aʲ`, `x²` over caret notation such as `a^i`, because Mermaid renders `^` literally. Keep TeX/MathJax notation for ordinary Markdown math. This preference also applies when editing math-heavy sibling sites such as `mathBeautifulFork`.
- Mermaid diagrams default to LTR rendering through `assets/js/custom-script.js`; do not wrap diagrams in `.english` just to fix transition order. Use `mermaid-rtl` or `%% dir: rtl %%` only for diagrams whose labels intentionally need RTL rendering.
- For Hebrew lettered sub-question lists, prefer a real ordered list with `{: .alefbet}` and ordinary Markdown numbering (`1.`, `2.`, `3.`) rather than hand-writing `א.`, `ב.`, `ג.` as separate `{: .subq}` paragraphs.
- Reusable pattern:

```md
{: .alefbet}
1. ...
2. ...
3. ...
```

- For English markdown tutorials, add this block near the top (after frontmatter and initial note):

```html
<style>
main {
  direction: ltr !important;
  text-align: left !important;
}
</style>
```

- For a short English block inside a Hebrew or mixed-language page, do not apply page-wide LTR styling. Wrap only that block with the shared `.english` class so its direction and alignment remain readable:

```html
<div markdown="1" class="english">

1. English list item.
2. Another English list item.

</div>
```

  Use this for English lists, prompts, quotations, and multi-paragraph examples. When writing mixed content, keep language changes visually contained in an appropriate wrapper instead of relying on inline `direction` or `text-align` styles. This keeps Hebrew pages clean and prevents LTR content from disrupting the surrounding RTL layout.

- Do not retroactively rewrite in-progress tutorials between Hebrew/English unless explicitly requested.

## Tutorial diff presentation convention

### Side-by-side word diffs: default for inline code changes

- Proactively use the shared `{% code_diff %}` / `{% endcode_diff %}` renderer
  when teaching additions, removals, or replacements of a word, qualifier,
  operator, or short expression within existing lines. Apply this across lessons,
  exercises, corrections, and refactoring walkthroughs; it is not specific to
  Android or View Binding. Do not wait for an explicit request for this format.
- Prefer it especially when the same small change repeats on several lines,
  such as adding `binding.` or `Console.`. Show aligned before/after code and
  highlight only the changed tokens. Avoid whole-line red/green replacement
  coloring or screenshots as the primary explanation of these small edits.
- Keep enough unchanged context to identify the method and edit location. Use
  short, coherent excerpts, with `⁞` on a context line for omitted code.
  The renderer calculates the word differences; do not hand-mark individual
  words with HTML or create page-specific diff styling.
- Use `full-width: true`. Before (`לפני`) stays on the left and after (`אחרי`)
  on the right, with corresponding lines aligned. This is intentionally a
  wide-screen view: never stack these panels or wrap code at a narrow breakpoint.
  Allow horizontal scrolling when space is insufficient. Ordinary two-column
  content can retain its usual responsive behavior.
- Author a focused unified-diff excerpt inside the Liquid block: start context
  lines with one space, removals with `-`, and additions with `+`; preserve code
  indentation after that prefix. Put the Liquid tags at column zero, outside
  Markdown fences. Do not include Git headers or `@@` hunk markers.
- For structural additions/removals where whole-line changes are the lesson,
  use an ordinary fenced `diff`, or `highlight diff mark_lines` when unchanged
  context needs emphasis. A request to improve a diff should first trigger this
  choice between word-level comparison and structural diff, not an automatic
  switch to whole-line highlighting.
- After editing, build the site and inspect the wide rendered comparison:
  verify left/right order, aligned lines, precise word highlights, and copyable
  source. Keep the shared renderer and styling aligned between BeautifulMivney
  and BeautifulYesodot. See [docs/code-diff.md](docs/code-diff.md) for the
  implementation, examples, limitations, and checks.

```liquid
{% code_diff %}
 public void onLoginClick(View view) {
-    String email = eTemail.getText().toString();
+    String email = binding.eTemail.getText().toString();
     ⁞
 }
{% endcode_diff %}
```

### Minimal, efficient tutorial transitions

- Treat every chapter as a transformation from the exact runnable state the student already has.
  Before authoring instructions, identify that state from a tracked baseline project and implement
  the proposed chapter in the step-validation project. Use the resulting Git diff as evidence for
  the tutorial; do not reconstruct the transition from memory or from a completed project alone.
- "Minimal" means the smallest coherent change that teaches and delivers the chapter's observable
  outcome. It does not mean replacing an existing file with a shorter final version. Preserve
  working Android-template code, dependencies, resources, themes, manifest entries, build types,
  and layout structure unless the chapter genuinely requires changing them.
- Assume the student must type and understand every changed line. Each added or removed line must
  either be explained in the current chapter or be an immediately understandable piece of stable
  scaffolding that prevents needless rework in a known near-future chapter.
- Optimize for both a small diff and a clean path to the final application. When a file is already
  being edited, it is acceptable to add a small amount of future-proof structure if it compiles,
  is useful now, introduces no unexplained concept, and is very likely to remain unchanged. Do not
  add dead buttons, inactive UI, unused entities, speculative abstractions, or later-chapter logic
  merely to reduce the number of future file touches.
- For an existing file, teach a focused contextual diff rather than pasting a replacement file.
  Show only the changed region plus enough unchanged lines to locate it safely. Present a complete
  file when the file is new, or when a true whole-file rewrite is itself the lesson and is clearer
  than a sequence of edits.
- Keep unrelated template lines visible as unchanged context when they help orientation, but never
  turn their presence into deletion instructions. For example, adding an ORM does not by itself
  justify removing AppCompat, Material, Activity KTX, ConstraintLayout, themes, or backup rules.
- Distinguish "omit from the walkthrough" from "delete from the project." Files and dependencies
  that are unrelated to the lesson should normally remain untouched and simply stay out of the
  instructions. Remove a subsystem only when the repository owner explicitly requests its deletion
  in the current scope; never infer deletion merely because the lesson does not teach or use it.
- Filter folder comparisons aggressively. Exclude `.idea/`, `.gradle/`, every `build/` directory,
  binaries, generated sources, local properties, wrapper noise, and formatting-only or newline-only
  churn unless one of them is the explicit subject of the lesson.
- Order edits so every build checkpoint is valid. In annotation-processing lessons, add and sync
  the processor before introducing generated-type references, create the annotated source, build,
  verify generation, and only then use generated classes in handwritten code.
- After writing the page, audit it line-for-line against the validation project's tracked diff.
  Every student-facing edit must exist in the project, every project source edit must be taught,
  and each checkpoint must build and demonstrate the stated behavior.

- For ordinary paired `לפני` / `אחרי` content outside `code_diff`, keep the logical Markdown/HTML
  source order as `לפני` first and `אחרי` second. Add the shared `before-after` modifier to
  the container: `<div class="two-columns before-after">`. On wide RTL pages this shows
  `לפני` on the left and `אחרי` on the right without reversing the source; on narrow screens
  the columns stack in logical source order, with `לפני` above `אחרי`.
- Use an ordinary fenced `diff` block for a simple structural change when the built-in `+` and `-`
  coloring communicates everything students need.
- For a complex structural diff, use Jekyll's Liquid highlighter with `mark_lines`
  to emphasize important unchanged context as well as the changed lines. For inline
  word-level edits, use `code_diff` as specified above.
- In a paired `לפני` / `אחרי` comparison, when unchanged lines are highlighted in the
  `אחרי` diff only to provide orientation, highlight those same logical lines in the `לפני`
  block as well. Matching highlights should act as visual anchors across both columns.
- Use this form, with `mark_lines` containing the displayed code-line numbers that need
  extra emphasis (the Liquid opening and closing lines are not counted):

```liquid
         {% highlight diff mark_lines="8 23" %}
         unchanged context
+added line
-removed line
         unchanged context to emphasize
         {% endhighlight %}
```

- Rendering of `highlight diff` blocks is whitespace-sensitive (the `code_diff`
  tag placement is different, as specified above):
  - `+` and `-` diff markers must be the very first character on their lines; never indent
    those markers.
  - Indent both `{% highlight diff ... %}` and `{% endhighlight %}` with the surrounding
    code block rather than placing the Liquid tags at column zero.
  - Preserve the source indentation after a leading diff marker and on unchanged context
    lines.
- When a diff abbreviates unchanged code, put the Unicode vertical ellipsis `⁞` on its own
  context line at the exact omission point. Do not use `...`; the four vertical dots make it
  explicit that code was skipped for brevity and is not literal source to copy.
- Before choosing `mark_lines`, count the rendered lines inside the highlight block,
  including blank code lines, and verify that the highlighted numbers point to the intended
  context. See the boundary-comment example in
  `android/CollectCircles/03.collect-circles-finish.md` near its `onCreate` diff.

## Important content highlighting and visual flow

- Keep lesson pages visually engaging and easy to scan. Use the repository's design classes to emphasize important guidance, decisions, warnings, successful outcomes, and reusable prompts:
  - `{: .box-note}` for a short, single-paragraph note;
  - `{: .box-success}` for a short, single-paragraph positive instruction or completed outcome;
  - `{: .box-warning}` for risks, guardrails, or caution;
  - `{: .box-error}` for a failure condition or prohibition that must stand out.
- When highlighted content contains a list, multiple paragraphs, Markdown structure, or another section, use a block wrapper instead of the short syntax:

```html
<div markdown="1" class="box-note">

...content with lists, paragraphs, or Markdown...

</div>
```

- Do not use a `text` code fence merely to emphasize ordinary prose or a prompt instruction; reserve code fences for literal commands, code, or text the reader should copy exactly. Prefer an appropriate design box when the content is instructional or presentation-oriented.
- Use `<details markdown="1"><summary>…</summary>` for secondary reference material so that the main presentation flow stays focused. Keep primary explanations and decisions visible.
- Prefer relative CSS units (`rem` for type scale and `em` for local proportional adjustments) over `px`, especially for text and spacing. Use `px` only when a fixed rendering unit is materially more appropriate, such as an SVG stroke width or a one-pixel border.

## Media include convention

- Prefer the repo's shared Jekyll includes for embedded media instead of hand-writing iframe/embed markup in lesson pages.
- YouTube videos:

```liquid
{% include youtube.html id="VIDEO_ID" %}
```

- Looping/autoplaying YouTube background-style embeds:

```liquid
{% include youtube_loop.html id="VIDEO_ID" %}
```

- Instagram reels/posts:

```liquid
{% include instagram.html id="REEL_OR_POST_ID" %}
```

  If a full Instagram URL is more reliable, use:

```liquid
{% include instagram.html url="https://www.instagram.com/reel/..." %}
```

- Local MP4 files under `assets/video/`:

```liquid
{% include mp4.html id="filename.mp4" %}
```

- For lesson companion videos, place the YouTube include near the start of the page body, immediately after front matter or the opening note, unless the lesson has a stronger local placement.

## Tutorial layout pattern convention

- When a step and a visual (screenshot/diagram) are best understood side-by-side, prefer the `two-columns` pattern instead of stacking.
- Encourage this specifically for GUI walkthroughs (for example: \"Create LoginActivity from GUI\" text on one side, screenshot on the other).
- Reusable pattern:

```html
<div class="two-columns">
<div markdown="1" class="column">
...step text...
</div>
<div markdown="1" class="column">
...image...
</div>
</div>
```

## Swipe navigation shared with BeautifulYesodot

- Both sites load `assets/js/sequence-navigation.js` from the footer. Keep the
  gesture implementation aligned, while tagging each site's own content links.
- Tag links within `main` using `data-sequence-nav="next"` /
  `data-sequence-nav="prev"`. Right swipe means next; left means previous.
  Use `data-swipe-ignore` for custom widgets that own their touch gestures.
- Mivney routes and tests: `docs/sequence-navigation.md` and
  `tests/sequence-navigation.spec.js`. Yesodot enables its Taba student sequence
  and has its own route fixture and browser tests at the same relative locations.
- Do not overwrite Yesodot's `custom-script.js` or `nav.html` during a port:
  it supports empty named menu views and has an `expandAllDetails()` helper.
  Its search placement and default menu IDs are site-specific. Consult the owner
  before standardizing ambiguous differences. See Yesodot's
  `docs/sibling-infrastructure-notes.md` for the focused comparison.
