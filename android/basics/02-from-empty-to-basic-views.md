---
layout: page
title: "2 · מונה עם View Binding"
subtitle: "מחברים בעצמנו את המסך של Empty Views Activity לקוד"
permalink: /android/basics/02-from-empty-to-basic-views/
menu_set: android
lang: he
lesson: 2
full-width: true
tags: [Android, Java, י״א, XML, View Binding, מתחילים]
---

{% include android/basics-nav.md opening=true %}

{: .box-success}
בשיעור הראשון בניתם מונה בתוך פרויקט שבו התבנית כבר יצרה את ה־View Binding ואת שני המסכים. ב־`ScoreCounterLab` תפעילו את ה־View Binding בעצמכם ותחברו את כפתורי המונה ל־`MainActivity`. בסוף שלב 3 תוכלו להריץ את המונה ולהסביר איך לחיצה משנה את המספר על המסך.

## מה קיבלנו מהתבנית?

| שאלה | `ScoreCounter` מהשיעור הקודם | `ScoreCounterLab` שנבנה היום |
|---:|---:|---:|
| מי מציג את הניקוד? | `FirstFragment` בתוך ה־Activity | `MainActivity` עצמה |
| היכן הכפתורים? | `fragment_first.xml` | `activity_main.xml` |
| איך ניגשים אליהם? | בעזרת ה־binding שהתבנית הכינה | נפעיל View Binding וניצור את האובייקט בעצמנו |

{: .box-note}
בשיעור 9 נוסיף כפתור **איך משחקים** שיפתח את מסך ההוראות. כרגע מספיק מסך אחד כדי לבדוק מה קורה בין הלחיצה לשינוי הניקוד.

## מפעילים View Binding ומריצים את המונה
{: #view-binding}

### 1. מתחילים מ־Empty Views Activity

במחשב המעבדה צרו **New Project**. בחרו **Empty Views Activity**, תנו לפרויקט את השם `ScoreCounterLab`, בחרו **Java** והשאירו **Kotlin DSL** בשדה של שפת הגדרות הבנייה. השתמשו בתיקייה חדשה ובשם חבילה שונה מזה של המונה הראשון, כך ששתי האפליקציות יוכלו להיות מותקנות במקביל. שם החבילה בדוגמאות הוא `com.example.scorecounterlab`. אם בחרתם חבילה אחרת, השתמשו בה בשורות `package`, בייבואי ה־binding ובשמות המחלקות שבגרף הניווט. הריצו פעם אחת ובדקו שאתם רואים **Hello World!**.

### 2. מחברים את הפריסה לקוד

ב־**Gradle Scripts > build.gradle.kts (Module :app)** חפשו את בלוק `android`. השאירו את ערכי הגרסאות וההגדרות של הפרויקט שלכם. סימן השמטה מייצג קוד קיים שנשאר במקומו. אחרי ה־Sync בנו את הפרויקט ובדקו שנוצרה `ActivityMainBinding` לפני שמפנים אליה ב־Java.

{% include android/view-binding.md namespace="com.example.scorecounterlab" compile_sdk=37 %}

`ActivityMainBinding` נוצרת עבור `activity_main.xml`. אחרי ההסבה `binding.getRoot()` נותנת ל־Activity את עץ הפקדים שנוצר מאותו XML. הריצו שוב. אם `ActivityMainBinding` עדיין מסומנת באדום, בדקו שביצעתם **Sync**, שהפרויקט נבנה, וש־Android Studio ייבאה את המחלקה מתוך תיקיית `databinding` של החבילה שלכם.

{: .box-success}
אותו **Hello World!** אמור להופיע גם אחרי ההסבה. בדקתם את החיבור החדש לפני שהוספתם אליו את המונה.

### 3. מחזירים את המונה למסך

ב־**app > res > values > strings.xml** הוסיפו את הטקסטים של המונה ושנו את הערך הקיים של `app_name`. הכותרת תשמש אותנו גם כשנוסיף סרגל כלים.

```diff
 <resources>
-    <string name="app_name">ScoreCounterLab</string>
+    <string name="app_name">מונה נקודות</string>
+    <string name="score_add">הוספת נקודה</string>
+    <string name="score_subtract">הפחתת נקודה</string>
 </resources>
```

ב־**app > res > layout > activity_main.xml** החליפו את ה־`TextView` של Hello World ב־`LinearLayout` של המונה. ה־`ConstraintLayout` החיצוני עם המזהה `main` הוא שורש התבנית. ה־`LinearLayout` הפנימי מסדר את המספר ואת הכפתורים מלמעלה למטה, כמו בשיעור הראשון. הרוחב `0dp` יחד עם אילוצי `start` ו־`end` מותח את המכל הפנימי בין שני הצדדים.

```diff
     tools:context=".MainActivity">

-    <TextView
-        android:layout_width="wrap_content"
+    <LinearLayout
+        android:layout_width="0dp"
         android:layout_height="wrap_content"
-        android:text="Hello World!"
-        app:layout_constraintBottom_toBottomOf="parent"
+        android:gravity="center_horizontal"
+        android:orientation="vertical"
+        android:padding="16dp"
         app:layout_constraintEnd_toEndOf="parent"
         app:layout_constraintStart_toStartOf="parent"
-        app:layout_constraintTop_toTopOf="parent" />
+        app:layout_constraintTop_toTopOf="parent">
+
+        <TextView
+            android:id="@+id/textview_score"
+            android:layout_width="wrap_content"
+            android:layout_height="wrap_content"
+            android:textSize="32sp"
+            tools:text="0" />
+
+        <Button
+            android:id="@+id/button_plus"
+            android:layout_width="wrap_content"
+            android:layout_height="wrap_content"
+            android:text="@string/score_add" />
+
+        <Button
+            android:id="@+id/button_minus"
+            android:layout_width="wrap_content"
+            android:layout_height="wrap_content"
+            android:text="@string/score_subtract" />
+    </LinearLayout>

 </androidx.constraintlayout.widget.ConstraintLayout>
```

שמרו ובנו את הפרויקט. המזהים בפריסה החדשה יופיעו כעת במחלקת ה־binding.

ב־**app > kotlin+java > com.example.scorecounterlab > MainActivity** הוסיפו את שדה הניקוד, את שני המאזינים ואת `showScore()`. כאן המאזינים נרשמים ב־`onCreate` אחרי שה־Activity כבר קיבלה את הפריסה. מזהה `button_plus` מופיע בקוד בתור `binding.buttonPlus`.

```diff

     private ActivityMainBinding binding;
+    private int score = 0;

     @Override
```

```diff
             return insets;
         });
+
+        binding.buttonPlus.setOnClickListener(v -> {
+            score++;
+            showScore();
+        });
+        binding.buttonMinus.setOnClickListener(v -> {
+            score--;
+            showScore();
+        });
+        showScore();
+    }
+
+    /** Displays the current score in the score label. */
+    private void showScore() {
+        binding.textviewScore.setText(String.valueOf(score));
     }
 }
```

{: .box-success}
הריצו מפתיחה חדשה. לחצו פעמיים על הוספה ופעם על הפחתה. התצוגה אמורה לעבור מ־0 ל־1, ל־2 ואז לחזור ל־1.

בדקו שאתם יכולים להצביע על `button_plus` בפריסה, על `binding.buttonPlus` ב־Java ועל הקריאה ל־`showScore()`. בשיעור הראשון מצאתם את המאזין ב־`FirstFragment`. כאן הצגתם את אותו מונה ישירות מתוך `MainActivity`, המחלקה שמערכת Android מפעילה כשפותחים את האפליקציה.

## להמשך הדרך

**מכאן ממשיכים לשיעור 3 עם המונה ב־`MainActivity`.** השאירו את הפרויקט פתוח. אם יש לכם סימנייה להרחבות של שיעור 2, אלה התחנות שלהן במסלול.

[7 · סרגל הכלים]({{ '/android/basics/07-toolbar/' | relative_url }}) ואחריו [8 · העברת המונה ל־Fragment]({{ '/android/basics/08-first-fragment/' | relative_url }})
{: #first-fragment}

[9 · מסך הוראות וחזרה למונה]({{ '/android/basics/09-navigation/' | relative_url }})
{: #navigation}

[10 · תפריט וכפתור עזרה צף]({{ '/android/basics/10-menu-and-help/' | relative_url }})
{: #toolbar-actions}

{% include android/basics-nav.md %}
