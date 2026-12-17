---
layout: page
title: "TicTacMenu — View Binding מהשיעור הראשון"
subtitle: "מפת שיעורי הפרויקט, מהוספת Activities ועד משחק בזמן אמת"
permalink: /android/projectStepsBinding/
lang: he
full-width: true
tags: [Android, Java, TicTacMenu, roadmap]
---

מסלול מקביל ל[שיעורי TicTacMenu המקוריים](/android/projectSteps/). מתחילים בפרויקט Empty Views חדש, מפעילים View Binding ב־011 ומשתמשים בו בכל מסך מהקמתו. אחרי המשחק המקומי נחבר את SignalR, נשמור את המסך הזה ונפתח לצדו משחק נוסף. אחרי הכניסה במייל וב־Google נחבר את המסך השני לחדרי Firebase RTDB.

| תחנה | שיעור | מה מתקדם בפרויקט |
|---:|---:|---:|
| מסכים ותפריטים | [011 — הוספת Activities]({{ '/android/projectStepsBinding/011addingActivities' | relative_url }}) | מחברים את MainActivity ואת MenuActivity בעזרת View Binding. |
| כלי עבודה | [012 — קיצור לפירמוט קוד]({{ '/android/projectStepsBinding/012androidCodeFormatting' | relative_url }}) | מגדירים ומתרגלים פירמוט ב־Android Studio. |
| מסכים ותפריטים | [013 — תפריט Overflow]({{ '/android/projectStepsBinding/013addingActivityToMenu' | relative_url }}) | מחברים תפריט לסרגל של MenuActivity. זו תחנת מעבר לפתרון הבא. |
| מסכים ותפריטים | [014a — יצירת תפריט Fragments]({{ '/android/projectStepsBinding/014a.creatingFragmentsMenu' | relative_url }}) | הופכים את MenuActivity למסך הפתיחה ומחברים את המגירה. |
| מסכים ותפריטים | [014b — הוספת Fragments למגירה]({{ '/android/projectStepsBinding/014b.AddingFragmentsToMenu' | relative_url }}) | מוסיפים יעדים לאזור התוכן המתחלף. |
| מודל המשחק | [015a — יצירת מודל Tic-Tac-Toe]({{ '/android/projectStepsBinding/015a.creatingTicTacToeModel' | relative_url }}) | מעבירים את חוקי המשחק למחלקת מודל. |
| מודל המשחק | [015b — חיבור המסך למודל]({{ '/android/projectStepsBinding/015b.AddingTicTacToeToMainActivity' | relative_url }}) | המסך מפעיל את המודל ומציג את תוצאותיו. |
| הרחבת היישום | [016 — משחק מרובה משתתפים]({{ '/android/projectStepsBinding/016.TicTacToeSignalR' | relative_url }}) | מוסיפים תקשורת באמצעות SignalR. |
| הרחבת היישום | [017 — Activity נוסף במגירה]({{ '/android/projectStepsBinding/017DuplicateAndAddActivityToMenu' | relative_url }}) | מוסיפים יעד ניווט נוסף. |
| זהות משתמש | [018a — מסך Login]({{ '/android/projectStepsBinding/018a.LoginActivityFromGui' | relative_url }}) | בונים מסך כניסה. |
| זהות משתמש | [018b — הקמת Firebase]({{ '/android/projectStepsBinding/018b.FirebaseProjectRtdbAuthSetup' | relative_url }}) | מחברים את הפרויקט לשירותי Firebase. |
| זהות משתמש | [018c — כניסה במייל ובסיסמה]({{ '/android/projectStepsBinding/018c.EmailPasswordLoginAndFBRef' | relative_url }}) | מוסיפים אימות משתמש והפניה למסד. |
| זהות משתמש | [018d — כניסה באמצעות Google]({{ '/android/projectStepsBinding/018d.GoogleOAuthLoginAndSHA1' | relative_url }}) | מוסיפים ספק כניסה נוסף. |
| View Binding | [019a — בדיקת מסך הכניסה]({{ '/android/projectStepsBinding/019a.BindingInsteadOfFindByID' | relative_url }}) | בודקים את שדות הכניסה בשני מסלולי האימות. |
| View Binding | [019b — Binding ב־MainActivity]({{ '/android/projectStepsBinding/019bBindingsForMainActivity' | relative_url }}) | עוקבים אחרי לחיצה מקומית ומהלך מהשרת. |
| View Binding | [019c — Binding ב־Fragments ובתפריט]({{ '/android/projectStepsBinding/019c.BindingForFragmentsAndMenuActivity' | relative_url }}) | בודקים את מחזור חיי התצוגה ואת מזהי התפריט. |
| עיצוב | [020 — יישור עיצוב המסכים]({{ '/android/projectStepsBinding/020tictacmenu-theme-alignment' | relative_url }}) | מאחדים את העיצוב של מסכי המשחק. |
| משחק בזמן אמת | [021a — לובי וחדרים ב־RTDB]({{ '/android/projectStepsBinding/021a.TicTacToeRTDBRooms' | relative_url }}) | מפרסמים חדרים ומאזינים לרשימה. |
| משחק בזמן אמת | [021b — מצב משחק בזמן אמת]({{ '/android/projectStepsBinding/021b.TicTacToeRTDBGame' | relative_url }}) | מצטרפים לחדר, משחקים או צופים באותו לוח. |

{: .box-note}
ב־018c בוחרים בין השיעור באנגלית שבטבלה ל[גרסה העברית](/android/projectStepsBinding/018c.EmailPasswordLoginAndFBRefHebrewBindings). שתיהן ממשיכות מאותו מסך ומובילות ל־018d. שיעורי 019 הם בדיקות ותרגול. אין צורך להסב את המסכים פעם נוספת.

למציאת נושא בלי לעבור על רצף הפרקים, השתמשו ב[מפת הנושאים]({{ '/android/topics-index' | relative_url }}). לתרגול מבודד עם דיפ ענפים, עברו ל[מעבדות הנושא]({{ '/android/topics/' | relative_url }}).
