---
layout: page
title: "7 · סרגל כלים ואילוצים"
subtitle: "מוסיפים כותרת קבועה ומגלים כיצד למנוע חפיפה"
permalink: /android/basics/07-toolbar/
menu_set: android
lang: he
lesson: 7
full-width: true
tags: [Android, Java, י״א, XML, Toolbar, ConstraintLayout]
---

{% include android/basics-nav.md opening=true %}

בסוף הניסויים נשארנו עם המונה שבנינו בשיעור 2. ממשיכים מהקבצים הנוכחיים. כעת נרצה כותרת שתישאר בראש היישום גם אחרי שנוסיף מסך הוראות. פתחו את `activity_main.xml`. מצאו את הקצה העליון של המונה ושאלו מי מפנה מקום לסרגל החדש.

## לפני שבונים · מנבאים חפיפה

ב־`LinearLayout` אנכי מספיק להוסיף רכיב לפני המונה. כאן ההורה המשותף הוא `ConstraintLayout`. אם נצמיד גם את הסרגל וגם את המונה לראש ההורה, כל אחד יקבל אותה נקודת התחלה. ציירו שני מלבנים וסמנו מה צריך להיות מחובר למה.

## 1. מוסיפים סרגל מעל המונה

ב־`activity_main.xml` הוסיפו `MaterialToolbar` מעל המונה. `?attr/actionBarSize` נותן לסרגל את הגובה שמוגדר בערכת העיצוב. הצמידו את ראש ה־`LinearLayout` לתחתית הסרגל. כך הסרגל והמונה מקבלים מקום משלהם על המסך.

```diff
     tools:context=".MainActivity">

+    <com.google.android.material.appbar.MaterialToolbar
+        android:id="@+id/toolbar"
+        android:layout_width="0dp"
+        android:layout_height="?attr/actionBarSize"
+        app:layout_constraintEnd_toEndOf="parent"
+        app:layout_constraintStart_toStartOf="parent"
+        app:layout_constraintTop_toTopOf="parent" />
+
     <LinearLayout
         android:layout_width="0dp"
```

הביטו ב־**Split** אחרי ההוספה. כעת שנו את האילוץ של ה־`LinearLayout` בלבד. האילוץ העליון של הסרגל עצמו נשאר מחובר להורה.

{% code_diff %}
         app:layout_constraintEnd_toEndOf="parent"
         app:layout_constraintStart_toStartOf="parent"
-        app:layout_constraintTop_toTopOf="parent">
+        app:layout_constraintTop_toBottomOf="@id/toolbar">

         <TextView
{% endcode_diff %}

## 2. מי מספק את הכותרת?

שמרו את הפריסה ובנו את הפרויקט. מצאו את השדה החדש `toolbar` בהשלמה האוטומטית של `binding`. ב־**app > manifests > AndroidManifest.xml** חפשו את `android:label` של היישום. עקבו אחרי `@string/app_name` עד לערך שנתתם לו בשיעור 2.

ב־`MainActivity` חברו את הסרגל בעזרת `setSupportActionBar` אחרי `setContentView`. תבנית הפרויקט משתמשת בערכת עיצוב מסוג `NoActionBar`, ולכן זה הסרגל שיופיע למעלה.

```diff
         binding = ActivityMainBinding.inflate(getLayoutInflater());
         setContentView(binding.getRoot());
+        setSupportActionBar(binding.toolbar);
         ViewCompat.setOnApplyWindowInsetsListener(binding.main, (v, insets) -> {
             Insets systemBars = insets.getInsets(WindowInsetsCompat.Type.systemBars());
```

{: .box-success}
**בדיקה בהרצה.** ודאו שהכותרת **מונה נקודות** מופיעה למעלה, והמספר וכפתורי המונה מופיעים מתחתיה.

{% include android/counter-comparison.html before="מונה בלבד" after="המונה מתחת לכותרת" image="toolbar" alt="הכותרת מונה נקודות מעל המספר ושני הכפתורים" %}

לחצו פעמיים על הוספה ופעם על הפחתה. בדקו שמוצג 1 ושהכותרת נשארה במקומה. הסבירו מדוע המאזינים לא דרשו שינוי.

<details markdown="1"><summary>הכותרת מכסה את המספר. מאיפה מתחילים?</summary>

בדקו את שני הרכיבים ב־`activity_main.xml`. לסרגל נדרש `layout_constraintTop_toTopOf` שמצביע על `parent`. למונה נדרש `layout_constraintTop_toBottomOf` שמצביע על `@id/toolbar`. אם רק השם שגוי, עקבו שוב אחרי `app_name` במקום להזיז את הרכיבים.

</details>

**לקראת השיעור הבא** הצביעו על מה שיישאר ב־Activity בזמן הצגת ההוראות ועל מה שיצטרך להתחלף.

{% include android/basics-nav.md %}
