# Smartphone yearly-project rubric: versioned assessment

Primary source: [Ministry smartphone 5-unit project rubric, תשפ״ז](https://meyda.education.gov.il/files/Pop/0files/CSIT/high-school/Smartphone-m-27.pdf).
Verified 2026-12-02, pages 1–8. The [archived תשפ״ו rubric](https://xn--5dbqnj.xn--eebf2b.com/mivney/0minhalot/smartphonesProject-5Tashph2Tashpaz.pdf)
is useful for historical review, not for counting current credits. Re-fetch the official
file for each assessment year and inspect the visual tables: Hebrew PDF extraction may
reorder qualifiers. Separate official requirements from any school-specific additions.

## Eligibility before score

The current checklist, p. 2, lists four basic gates: a working Android app, substantial
logic, a suitable interactive interface, and relevant events and runtime permissions.
The introductory p. 1 still refers to gates 1–5; the specific §5 note, p. 3, says AI can
substitute for a §6 topic now and becomes mandatory in תשפ״ח. Do not infer a current
AI requirement from the introduction. If an eligibility decision depends on the
inconsistent numbering, flag it for examiner confirmation. Static review does not
establish live operation, and screens or permissions should serve the application.

| Item | תשפ״ז, 5 units |
|:---|:---|
| §5 / §6 | Two qualifying topics minimum. A qualifying §5 AI route can substitute for one §6 topic. |
| §7 | Actual database read and write. A remote database with read/write and synchronous updates also counts as two §10 topics. |
| §8 option A | At least three §9 topics. |
| §8 option B | At least two §9 topics and two §10 topics. The note requiring four §10 topics is for תשפ״ח. |

§5 offers four distinct routes; record the route and its runnable evidence:

1. **LLM API:** defined structured output, parsing, and a consumer in app logic or storage;
   displaying the raw text is not enough.
2. **Pre-trained model:** structured analysis results actually used by app logic, not just
   a model invocation or sample preview.
3. **Runtime AI agent:** natural-language input drives a call to a real app function or
   internal logic; a conversational response alone does not demonstrate this.
4. **Custom-trained model:** data preparation code, training, export, and integrated
   inference. A pre-trained import without the pipeline is not route 4.

§6 includes WorkManager / job scheduling, RecyclerView, non-media API data use, a
substantial Service, complex relational DB use, authoring a ContentProvider, and other
listed topics. Check platform qualifiers in the published list rather than carrying
forward the older Android/MAUI entries. Plain Android View Binding is not a listed
standalone Android topic. The §6 API-data item and ViewPager combination still appear
this year; their transfer and removal notes refer to תשפ״ח. Standalone custom animation
from the old list is absent. Do not carry forward the archived equivalence for multiple
§6 topics.

§7 excludes SharedPreferences, text files, and XML/JSON from database credit, including
file-based persistence implemented with AtomicFile. Firebase Authentication or Messaging
alone does not establish data read/write. If claiming the remote DB equivalence, show
the update behavior rather than just a dependency or configuration.

§9 includes SurfaceView, AlarmManager plus notifications (§9.2), graphical View,
maps/location, connectivity, server API development, and other listed technologies.
A substantial deterministic solver may fit §9.10, but is not custom model training
(§5 route 4). The multiplayer item (§9.12) requires real-time cross-user effects or
shared-resource conflict handling, not just sign-in or a shared screen.

§10 includes ActivityResultContract (§10.7), sensors (§10.11), and **using** a
ContentProvider (§10.13). **Writing** a provider that supplies data or a service to
other apps and is declared in the manifest is §6.6. Do not award both credits merely
because the same class is present, or count multiple calls to one API as multiple topics.
Record any reliance on equivalences and flag ambiguous overlaps for examiner review.

## Evidence worksheet

For each project, record:

| Field | Required content |
|:---|:---|
| Rubric/year | Source URL, access date, applicable year and local amendments |
| §1–4 | Relevant source, runtime and interaction evidence; unresolved gates |
| §5–6 | Topic IDs, meaningful implementation, and any qualifying §5 route used as a substitution |
| §7 | Read path, write path, database type, actual data flow; not just imports |
| §8–10 | Proposed route with individual topic IDs and justified equivalences |
| AI attribution | Attribute borrowed or generated code separately from any optional AI functionality in the app |
| §11–17 | Complexity, OOP, menus/dialogs, style, structures, relevance, cohort originality |
| Dossier | Provided / partial / not supplied; inspect against pp.6–7 separately |
| Demonstration | What built, what ran, what was actually observed, and environment limits |
| Defense | Student explanation, tracing, live change and tests; not inferred from source |

Use source-supported / partial / not detected / externally dependent / unverified. A
negative keyword scan is not proof of absence. Do not automatically output a numeric grade
or “disqualified”: eligibility and grading require evidence unavailable in source alone.

Pages 6–7 grade the dossier separately and state that it is 20% of the overall grade. Page 8 grades project presentation, functioning,
database use, §6 topics, code mastery, theory and extensions. Code mastery is 25% and theory
15%; a source scanner cannot award those. The report should not conflate the dossier and
project scoring tables, invent an undocumented weighting, or award bonus points beyond the
100-point cap. Sophistication may warrant bonus consideration; it does not waive missing
mandatory requirements. Originality must be judged against an actual cohort and attribution,
not against an assumed “student style”.
