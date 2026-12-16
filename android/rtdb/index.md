---
layout: page
menu_set: android
title: "Class Netflix עם Firebase Realtime Database"
subtitle: "שלושה שיעורים ב־Java וב־XML. טבלה אחת שמתעדכנת בשני טלפונים"
permalink: /android/rtdb/
lang: he
full-width: true
tags: [Android, Java, Firebase, RTDB, View Binding]
---

{: .box-note}
**לפרויקט השנתי אני ממליץ על RTDB. בחרו מסלול אחד בלבד.** מעדיפים מסד נתונים יחסי עם טבלאות, מפתחות זרים ושאילתות `JOIN`? בחרו ב[מסלול SQLite עם Requery](/android/sqlite/).

<div class="two-columns">
<div markdown="1" class="column">

**מאיה ונועה ראו את Dune. מאיה נתנה 8 ונועה נתנה 10.** שנו את הדירוג של מאיה בטלפון אחד. איך הטלפון השני יודע איזו שורה השתנתה?

בונים אפליקציה אחת לאורך שלושה שיעורים. שומרים שמות, סרטים ודירוגים בעץ משותף ב־Firebase Realtime Database, בקיצור **RTDB**. בכל שיעור מריצים ובודקים לפני שממשיכים.

זהו המשך ל־TicTacMenu. ב־[021a פרסמנו חדרי משחק ב־RTDB](/android/projectSteps/021a.TicTacToeRTDBRooms) וב־[021b ראינו כל מהלך בשני טלפונים](/android/projectSteps/021b.TicTacToeRTDBGame). כאן נפתח פרויקט חדש ונשתמש באותו רעיון כדי לעדכן דירוגים.

[התחילו ב־01 — הורדה וחיבור ל־Firebase](/android/rtdb/01.live-table){: data-sequence-nav="next"}

הכינו Android Studio, חשבון Google וטלפון או אמולטור עם Android 12 ומעלה. לניסוי בזוגות הפעילו את אותה אפליקציה על שני מכשירים. אפשר לעבוד גם עם אמולטור אחד וחלון הדפדפן של Firebase.

</div>
<div markdown="1" class="column">

<img src="{{ '/android/rtdb/03-table.png' | relative_url }}" width="230" alt="מסך הסיום עם חמש הצבעות. מאיה ונועה נתנו ציונים שונים לאותו סרט">

</div>
</div>

## מסלול העבודה

| שיעור | מה מכניסים לפרויקט | איך יודעים שהצלחנו |
|---:|---:|---:|
| [01 — טבלה חיה](/android/rtdb/01.live-table) | מחברים פרויקט עם View Binding לעץ נתונים ומחברים שני מזהים לשמות | משנים מספר בדפדפן ורואים אותו משתנה בטלפון |
| [02 — עריכה ומחיקה](/android/rtdb/02.edit-vote) | בוחרים ציון, כותבים לנתיב שלו ומוחקים רק הצבעה אחת | ה־10 של נועה נשאר. אחרי הפעלה מחדש נשארות שלוש שורות |
| [03 — הוספות](/android/rtdb/03.add-vote) | יוצרים תלמידה וסרט עם `push()` ובוחרים אותם מרשימות | הצבעה חוזרת משנה את הציון בלי ליצור שורה נוספת |

החליקו ימינה מהמפה לשיעור הראשון ושמאלה כדי לחזור. אחרי שגוללים מעבר לכותרת אפשר להשתמש גם בחיצים בסרגל העליון.

{: .box-warning}
כל צוות עובד בפרויקט Firebase משלו. המסד פתוח לקריאה ולכתיבה של כולם, לכן השתמשו בנתונים מומצאים בלבד.

[מפת הנושאים באנדרואיד](/android/topics-index) · [מסלולי הפרויקטים](/android/)
