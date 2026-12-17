---
layout: page
full-width: true
title: "הוספת Activities"
subtitle: "הוספת מסכים (Activities) לפרוייקט"
tags: [אנדרואיד, Activity, Adding Activities]
lang: he
---


{: .box-note}
במסלול זה עובדים בפרויקט **`TicTacMenu`**. ההנחיות כאן מתאימות גם לפרויקט חדש:
אם טרם יצרתם אותו, בחרו **Empty Views Activity** בשפת **Java**, בשם `TicTacMenu`
ובחבילה `com.example.tictacmenu`. אם כבר יש לכם עותק מהמסלול המקורי, השתמשו בתיקייה חדשה ובאמולטור נפרד כי לשני העותקים אותו מזהה אפליקציה. ב־GitHub אפשר לבחור שם מאגר פנוי כגון `TicTacMenuBinding` בלי לשנות את שם הפרויקט. לפני שמוסיפים Activities, שמרו את מצב הפתיחה לפי השלבים הבאים.

{% include android/project-start.md project_name="TicTacMenu" namespace="com.example.tictacmenu" next_change="המעבר ל־View Binding" next_commit="Enable View Binding" %}

## מחברים את MainActivity לפני יצירת המסך הבא

שמרו את גרסת ה־SDK של התבנית שלכם. אחרי הסנכרון שבשלב 1 בנו את הפרויקט כדי ליצור את מחלקת ה־binding לפני הוספת ה־import. אם קיים כבר בלוק `buildFeatures` הוסיפו רק את השורה החסרה.

{% include android/view-binding.md namespace="com.example.tictacmenu" %}

הריצו שוב. הכיתוב Hello World נשאר זהה. הציבו נקודת עצירה אחרי `setContentView` ובדקו ב־Debug ש־`binding.getRoot()` הוא השורש שהצגתם. בהמשך ניגש דרך אותו אובייקט גם לרכיבים בתוכו.

ב־`app > kotlin+java > com.example.tictacmenu` צרו בעזרת **New → Package** את החבילות `activities` ו־`shell`. העבירו את `MainActivity` בעזרת **Refactor → Move** אל `activities`. ודאו שהשם במניפסט וב־`tools:context` של `activity_main.xml` הוא `.activities.MainActivity`. הייבוא של `ActivityMainBinding` נשאר תחת `com.example.tictacmenu.databinding`.

<details markdown="1"><summary>לפני שמתחילים: מהו Activity?</summary>

`Activity` היא מסך בעל מחזור חיים שמנוהל בידי Android. היא אינה רק קובץ Java:

- מחלקת ה־Java מגיבה לאירועים ומנהלת את התנהגות המסך.
- קובץ ה־layout מתאר את ה־Views שיופיעו בו.
- רישום ב־`AndroidManifest.xml` מודיע למערכת שהמסך קיים ושמותר לפתוח אותו.

כאשר ה־wizard יוצר `Empty Views Activity`, הוא מחבר עבורנו את שלושת החלקים האלה. לכן כדאי
להשתמש בו בשלב הראשון ולא ליצור רק קובץ Java ידני. מסך שנכתב בקוד אך אינו רשום ב־Manifest
אינו חלק מלא מן היישום, ו־`Intent` שינסה לפתוח אותו ייכשל.

</details>



## הוסף את ה-Activities שתכננת כ- Empty Views Activities

במסלול הזה הוסיפו כעת רק את `MenuActivity` בחבילת `shell`, עם `activity_menu.xml`. השאירו את **Launcher Activity** כבוי.

1. משתמשים בתפריט הבא:
    ![adding Empty Views Activity](/assets/img/011/image.png)
    -  **אם הנכם בוחרים מהגלריה, זה נראה כך:**
        ![Empty Views Activity, in Gallery screens](/assets/img/011/image-1.png)
1. אמור להופיע מסך יצירה כמו בתמונה 
    ![alt text](/assets/img/011/image-2.png)

    - חשוב לרשום את המילה Activity כמו בתמונה (naming conventions),
    - **וחשוב לבחור Java** כשפה. אם האפשרות לבחירת שפה אינה זמינה - כנראה שבחרתי Empty Activity וא משהו אחר שמחייב Kotlin

1. אם הכל תקין, במסך ההוספה ל-Git, יופיע שנוספו רק 2 קבצים ולא 7 או 13.
    ![alt text](/assets/img/011/image-3.png)

1. בנו את הפרויקט. ודאו שהאשף רשם את `.shell.MenuActivity` במניפסט. בצעו את ההתאמות הבאות לפני ההרצה.

### אותו חיבור במסך נוסף

ב־`MenuActivity.java` הוסיפו `import com.example.tictacmenu.databinding.ActivityMenuBinding;` ליד הייבואים. אין צורך לחזור ל־Gradle. השאירו את גוף המאזין לשולי המערכת במקומו.

{% code_diff %}
 public class MenuActivity extends AppCompatActivity {
+    private ActivityMenuBinding binding;
     ⁞
         EdgeToEdge.enable(this);
-        setContentView(R.layout.activity_menu);
-        ViewCompat.setOnApplyWindowInsetsListener(findViewById(R.id.main), (v, insets) -> {
+        binding = ActivityMenuBinding.inflate(getLayoutInflater());
+        setContentView(binding.getRoot());
+        ViewCompat.setOnApplyWindowInsetsListener(binding.getRoot(), (v, insets) -> {
             ⁞
{% endcode_diff %}

### בודקים מעבר בין המסכים

עד שהמגירה תהיה מסך הפתיחה, נשתמש בכיתוב הקיים כקישור לתפריט. ב־`app > res > layout > activity_main.xml` שנו את ה־TextView הקיים ושמרו את האילוצים שלו.

{% code_diff %}
     <TextView
+        android:id="@+id/openMenu"
         android:layout_width="wrap_content"
         android:layout_height="wrap_content"
-        android:text="Hello World!"
+        android:text="Open menu"
         ⁞
{% endcode_diff %}

בנו שוב. הוסיפו ב־`MainActivity` את הייבואים `android.content.Intent` ו־`com.example.tictacmenu.shell.MenuActivity` וחברו את הלחיצה מיד אחרי הצגת השורש.

```diff
         setContentView(binding.getRoot());
+        binding.openMenu.setOnClickListener(v ->
+                startActivity(new Intent(this, MenuActivity.class)));
         ViewCompat.setOnApplyWindowInsetsListener(binding.main, (v, insets) -> {
```

לחצו על Open menu. בשלב הזה המסך השני עדיין ריק. לחצו על חזרה ובדקו ששוב מוצג Open menu.

1. הריצו את הפרוייקט. אם יש בעיות הקשורות לגרסאות פיתרו אותן [בעזרת המדריך הבא](/android/projectSteps/027versionUpdates)

1. **Commit, Push**: בכל פעם שיש עדכון - אפילו קטן - נרצה לשמור תמונת מצב. אפשר להתעקש על ה-Commit למרות שיש Warnings.
    - נבחר את הcheckbox העליון כדי לסמן את כולם
    - נרשום הודעת commit
    - ונעשה commit and push

{: .box-success}
בסיום, פתחו כל Activity לפחות פעם אחת. עצם העובדה שהפרויקט נבנה אינה מוכיחה שהמסך נרשם
נכון או שה־layout שלו נטען בלי שגיאה.

## המשך

- [012 - הגדרת קיצור לפירמוט קוד](/android/projectStepsBinding/012androidCodeFormatting){: data-sequence-nav="next"}

<!-- gemini-tutor-links:start -->
<div markdown="1" class="hebrew">

## מורה־עזר ב־Gemini

{: .box-note}
[פתחו את Gem: מורה דרך: מסכים ותפריט TicTacMenu](https://gemini.google.com/gem/1_OcLkkcviNOaC_l65AYtNnlbYY9mj_cz?usp=sharing) כדי לקבל רמזים, שאלות אבחון והסברים המתאימים לשלב שבו אתם נמצאים.

</div>
<!-- gemini-tutor-links:end -->
