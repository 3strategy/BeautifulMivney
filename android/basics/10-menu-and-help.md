---
layout: page
title: "10 · תפריט, עזרה והדגמה עצמאית"
subtitle: "משלימים את שני המסכים ומעבירים את האפליקציה לבדיקת חברים"
permalink: /android/basics/10-menu-and-help/
menu_set: android
lang: he
lesson: 10
full-width: true
tags: [Android, Java, י״א, Menu, Snackbar, FAB]
---

{% include android/basics-nav.md opening=true %}

פתחו את ההוראות וחזרו למונה. בדקו שהניקוד נשמר. בשני המסכים רוצים להציג עזרה קצרה ולתת אפשרות לקרוא על האפליקציה. איפה נכתוב את הקוד פעם אחת כך שיפעל גם בהוראות וגם במונה?

## שתי פעולות, שתי דרכי גישה

כמו בתבנית **Basic Views Activity**, סרגל הכלים יכול להציע פעולה בתפריט, וה־Activity יכולה להציג כפתור צף מעל המסך הנוכחי. כאן **אודות** יציג הודעה קצרה, והכפתור הצף יזכיר איך מפעילים את המונה.

לפני העריכה, הציעו איזו פעולה כדאי להשאיר גלויה ואיזו אפשר להכניס לתפריט. תפריט מורכב מהגדרת הפריטים, מהקוד שמציג אותם ומהטיפול בבחירה. חפשו את שלושת החלקים גם ב[תקציר התפריטים של זאב]({{ '/android/zeev/meetings/' | relative_url }}#id-meeting-12-menu-course).

## 1. שמות הפעולות והודעות למשתמש

ב־`strings.xml` הוסיפו את התוויות וההודעות. צרו תיקיית משאבים מסוג **menu** ובתוכה את `menu_main.xml`. הערך `never` מציג את הפריט בתוך תפריט שלוש הנקודות.

```diff
     <string name="rules_text">לחצו על הוספת נקודה כדי להעלות את הניקוד ועל הפחתת נקודה כדי להוריד אותו.</string>
     <string name="return_to_score">חזרה למונה</string>
+    <string name="help_button">עזרה קצרה</string>
+    <string name="help_message">פלוס מוסיף נקודה ומינוס מפחית נקודה.</string>
+    <string name="menu_about">אודות</string>
+    <string name="about_message">מונה נקודות — תרגיל Android לכיתה י״א</string>
 </resources>
```

```xml
<?xml version="1.0" encoding="utf-8"?>
<menu xmlns:android="http://schemas.android.com/apk/res/android"
    xmlns:app="http://schemas.android.com/apk/res-auto">
    <item
        android:id="@+id/action_about"
        android:title="@string/menu_about"
        app:showAsAction="never" />
</menu>
```

## 2. מוסיפים כפתור משותף לשני המסכים

ב־`activity_main.xml` הוסיפו `FloatingActionButton` אחרי המארח. `contentDescription` נותן לכפתור שם גם עבור קוראי מסך. שמרו ובנו את הפרויקט. ודאו ש־`binding.fab` זמין ב־`MainActivity`.

```diff
         app:navGraph="@navigation/nav_graph" />

+    <com.google.android.material.floatingactionbutton.FloatingActionButton
+        android:id="@+id/fab"
+        android:layout_width="wrap_content"
+        android:layout_height="wrap_content"
+        android:layout_margin="16dp"
+        android:contentDescription="@string/help_button"
+        app:layout_constraintBottom_toBottomOf="parent"
+        app:layout_constraintEnd_toEndOf="parent"
+        app:srcCompat="@android:drawable/ic_menu_help" />
 </androidx.constraintlayout.widget.ConstraintLayout>
```

## 3. מחברים את הפעולות ב־MainActivity

ב־`MainActivity.java` חברו את התפריט ואת הכפתור הצף. שניהם ישתמשו ב־`showMessage` כדי להציג הודעה קצרה מסוג `Snackbar`. הקריאה ל־`setAnchorView` מציבה את ההודעה מעל הכפתור הצף כדי שהוא יישאר נגיש.

`onCreateOptionsMenu` טוענת את הגדרת התפריט. `onOptionsItemSelected` בודקת איזה פריט נבחר. אם זיהינו את `action_about` נחזיר `true` כדי לסמן שטיפלנו בבחירה. שאר הבחירות עוברות למימוש של מחלקת האב.

```diff
 import android.os.Bundle;
+import android.view.Menu;
+import android.view.MenuItem;

 import androidx.activity.EdgeToEdge;
```

```diff
 import com.example.scorecounterlab.databinding.ActivityMainBinding;
+import com.google.android.material.snackbar.Snackbar;

 public class MainActivity extends AppCompatActivity {

```

```diff
         appBarConfiguration = new AppBarConfiguration.Builder(navController.getGraph()).build();
         NavigationUI.setupActionBarWithNavController(this, navController, appBarConfiguration);
+
+        binding.fab.setOnClickListener(view -> showMessage(R.string.help_message));
+    }
+
+    /** Adds the About item to the toolbar's overflow menu. */
+    @Override
+    public boolean onCreateOptionsMenu(Menu menu) {
+        getMenuInflater().inflate(R.menu.menu_main, menu);
+        return true;
+    }
+
+    /** Shows the app's About message when its menu item is selected. */
+    @Override
+    public boolean onOptionsItemSelected(MenuItem item) {
+        if (item.getItemId() == R.id.action_about) {
+            showMessage(R.string.about_message);
+            return true;
+        }
+        return super.onOptionsItemSelected(item);
+    }
+
+    /** Shows a short message above the floating action button. */
+    private void showMessage(int message) {
+        Snackbar.make(binding.getRoot(), message, Snackbar.LENGTH_LONG)
+                .setAnchorView(binding.fab).show();
     }

```

{: .box-success}
**בדיקה בהרצה.** לחצו על הכפתור הצף ובדקו שמופיעה שורת העזרה. פתחו את תפריט שלוש הנקודות ובחרו **אודות**. נסו את שתי הפעולות גם במסך ההוראות.

להעמקה קראו על [View Binding בתיעוד Android](https://developer.android.com/topic/libraries/view-binding) ועל [החיבור בין סרגל הכלים לגרף הניווט](https://developer.android.com/guide/navigation/integrations/ui).

<div class="two-columns" style="max-width: 35rem; margin: 1rem auto; text-align: center;">
  <figure class="column">
    <figcaption>עזרה במונה</figcaption>
    <img src="{{ '/assets/img/android-basics/counter-help.png' | relative_url }}" alt="לחיצה על סימן השאלה מציגה הסבר מעל הכפתור הצף" loading="lazy" style="width: min(100%, 15rem);">
  </figure>
  <figure class="column">
    <figcaption>אודות במסך ההוראות</figcaption>
    <img src="{{ '/assets/img/android-basics/counter-about.png' | relative_url }}" alt="בחירת אודות מהתפריט במסך איך משחקים מציגה את שם התרגיל" loading="lazy" style="width: min(100%, 15rem);">
  </figure>
</div>

## משימת סיום בזוגות · מסירה לקבוצה אחרת

העבירו את המכשיר לזוג אחר בלי להסביר איפה נמצאת כל פעולה. בקשו מהם לבצע את הבדיקה. שימו לב היכן הם מחפשים את העזרה.

| בקשה מהבודקים | מה מצפים לראות? |
|---:|---:|
| התחילו מ־0 והפחיתו פעמיים | מוצג ‎−2. |
| פתחו את ההוראות, הציגו עזרה ואז אודות | הכותרת נשארת **איך משחקים**. כל פעולה מראה את ההודעה המתאימה. |
| חזרו דרך הסרגל ולחצו הוספה פעם אחת | אחרי החזרה מופיע ‎−2 ואחרי ההוספה ‎−1. |

**שינוי עצמאי.** נסחו הודעת עזרה שמסבירה גם איך חוזרים מההוראות. החליפו רק את הערך של `help_message` ב־`strings.xml`. הדגימו את השינוי בשני המסכים בלי לשנות את ההודעה של **אודות**. הסבירו מדוע הספיק שינוי אחד.

<details markdown="1"><summary>לדיון אחרי ההדגמה</summary>

הסרגל והכפתור הצף שייכים ל־`MainActivity`. ההחלפה בין ה־Fragments מתרחשת בתוך המארח. לכן אותו מאזין מפנה לאותה מחרוזת בשני המסכים. לעומת זאת, רק `FirstFragment` זקוק לכפתורי הניקוד. הראו לשותפים היכן כל אחד מן הרכיבים הוגדר.

</details>

## מה בונים עכשיו?

כדי לתרגל מעבר בין Activities אפשר לעבור ל[מפת TicTacMenu]({{ '/android/projectSteps/' | relative_url }}). כדי לפתח משחק שבו מציירים ומגיבים למגע, התחילו ב[מפת CollectCircles]({{ '/android/CollectCircles/' | relative_url }}). אלה פרויקטים נפרדים. שמרו את המונה להשוואה.

{% include android/basics-nav.md %}
