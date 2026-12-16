# Class Netflix · teacher handoff · 16 December 2026

## Before class

1. Decide who needs shared data. Use 04B as a complete local outcome. Give students the public-data warning and check Railway eligibility, capacity, remaining time and budget before 05.
2. Bring one offline reference and a separate emulator for the online build. The package is intentionally identical. SQLite v2 cannot be opened by the v1 lesson. Never use a student's installed app for downgrade testing.
3. Use the Android-specific Railway workspace project, independent of Taba. Never point the phones to a Taba URL or mount its volume. Do not publish the test endpoint. Every eligible student creates a separate service and uses fictional data.
4. Keep a copy of the student's local checkpoint. The online path replaces the data source. It does not upload the phone's file. A stopped deployment needs a fresh deploy before a demonstration.
5. Ask students to show which two values identify a row, which code they adapted and how they can tell when the second phone reads again. Refresh and periodic GET are not a promise of real-time push or additional assessment points.

## What was verified

- The baseline and four student milestones came from `sqlrequerySteps2` history. The implementation used isolated copies in order, with the Movie guard from 02 onward. Neither manual twin was edited.
- The Android Studio reference `sqlrequery` is the local solution. Java/XML stayed direct and the edit follow-up requires no new files or dependencies. The `sqlrequeryRailway` sibling keeps a standalone Java 21 build under `server` and a Java Android client under `app`.
- API 36 fresh install and v1→v2 upgrade preserved 3 students and produced 3 movies and 4 ratings. Lia + Coco + 7 produced five. A duplicate was rejected. Delete left four. Editing Maya/Dune to 6 preserved Noa/Dune at 10. 11 was rejected. Restart after deleting all left 4 students, 4 movies and zero ratings.
- Built the intermediate 03 JOIN, 06 added libraries and UI, 06 before removing Android Requery, the final client and the polling extension. Debug lint passed on both references with warnings about existing template resources, dependency style or versions. The hosted Android unit task runs the existing template test. Functional checks used the API and actual emulator UI.
- Tested the ZIP starter, then the completed routes, against one database directory. Checked 400, 404 and 409, Hebrew text and restart with no ratings. Dropping connectivity produced the Refresh message and retained the previous list.
- Deployed the extracted starter onto a dedicated Railway project using the official CLI with the server directory as the build root. The public HTTPS endpoint returned four seeded rows. Added Lia, Coco and 7 using the printed PowerShell. Restarted the service, then deployed the completed handlers. The fifth row persisted. The printed PUT changed 7 to 6 and DELETE removed the association.
- On two emulators over Railway HTTPS, A added the pair, B refreshed and edited it, A refreshed and deleted it, B refreshed. The optional 10-second version picked up Maya's changed score without tapping. The live check used CLI upload. GitHub autodeploy setup is the student workflow and was not exercised here.
- Removed the active test deployment after verification. The dedicated project and its /data volume remain. The reference defaults to loopback for repeatable desktop practice. See its README for adb reverse. The student instructions use a personal HTTPS domain throughout.

## Keeping downloads accurate

- `server-starter.zip` contains one `server/` folder. Take the hosted reference server sources, the two Gradle files, Dockerfile, ignore files and license. Replace only the PUT and DELETE blocks in Server.java with the 05 insertion comment. Include the database methods so students can recognize them. Exclude local files, databases, build output and caches.
- `android-api.zip` contains the client's Api.java and Screen.java plus license. Preserve the names of their JSON fields. Avoid copying the server Screen into the Android app.
- Build both extracted states with the project's Gradle wrapper and `-p server installDist`. Run the starter against a new local directory. After applying the printed solution, run against the same file and check persistence. Check both downloads again from the rendered site.
- LessonStudio imports `01-rating-he.md` and `02-phones-he.md` separately. Import only the spoken scripts. Keep `storyboard-he.md` open beside the editor. The script parser estimated 80 and 79 seconds respectively.
