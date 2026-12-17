---
layout: page
title: "8 · המונה עובר ל־Fragment"
subtitle: "משאירים את הסרגל ב־Activity ומעבירים את הפקדים והניקוד למסך מתארח"
permalink: /android/basics/08-first-fragment/
menu_set: android
lang: he
lesson: 8
full-width: true
tags: [Android, Java, י״א, Fragments, View Binding, Navigation]
---

{% include android/basics-nav.md opening=true %}

ודאו שהמונה עובד מתחת לסרגל. בשיעור 1 התבנית הכינה עבורנו `FirstFragment`. עכשיו נוסיף `FirstFragment` משלנו ל־`ScoreCounterLab`. המטרה היא שהמונה ייראה ויפעל כמו קודם, אבל נוכל להחליף את תוכן המסך בלי להחליף את הסרגל.

## מי אחראי על מה?

`Fragment` הוא חלק מממשק המשתמש שמתארח בתוך Activity. יש לו מחלקה משלו, והוא יכול ליצור ולשחרר את הפקדים שלו בזמן שה־Activity ממשיכה לפעול.

ה־Activity מחזיקה את סרגל הכלים ואת המקום שבו יוצג המסך. נכניס למקום הזה `NavHostFragment`, שמציג את היעד הנוכחי מתוך **גרף ניווט**. כרגע יהיה לגרף יעד אחד, `FirstFragment`.

```mermaid
flowchart LR
    A[MainActivity] --> T[Toolbar]
    A --> H[NavHostFragment]
    H --> F[FirstFragment]
```

בתרשים, הסרגל והמארח הם שני ענפים נפרדים. בשיעור הבא יוחלף רק היעד שבתוך המארח. להמחשה ראו את [ההשוואה בין Activity ל־Fragment אצל זאב]({{ '/android/zeev/meetings/' | relative_url }}#id-meeting-6-bagrut-fragments).

## 1. מוסיפים את ספריות הניווט

ב־**Gradle Scripts > libs.versions.toml** הוסיפו גרסה משותפת לשתי ספריות הניווט. כמו שראינו ב[קטלוג הגרסאות בשיעור 3]({{ '/android/basics/android-studio-intro/' | relative_url }}#version-catalog), כל `version.ref` מפנה לשם ב־`[versions]`. כאן שתי הספריות יפנו אל `navigation`, ולכן בעת שדרוג נעדכן מספר אחד. ספריית `navigation-fragment` מספקת את המארח ואת הניווט בין Fragments. ספריית `navigation-ui` מחברת את גרף הניווט לסרגל הכלים.

השאירו את הגרסאות הקיימות בפרויקט. הכניסו את `navigation` בסוף `[versions]` ואת שתי הגדרות הספריות בסוף `[libraries]`. שורות ההקשר עשויות להשתנות מתבנית לתבנית.

```diff
 constraintlayout = "2.2.2"

+navigation = "2.10.2"
+
 [libraries]
 junit = { group = "junit", name = "junit", version.ref = "junit" }
```

```diff
 constraintlayout = { group = "androidx.constraintlayout", name = "constraintlayout", version.ref = "constraintlayout" }

+navigation-fragment = { group = "androidx.navigation", name = "navigation-fragment", version.ref = "navigation" }
+navigation-ui = { group = "androidx.navigation", name = "navigation-ui", version.ref = "navigation" }
+
 [plugins]
 android-application = { id = "com.android.application", version.ref = "agp" }
```

ב־**Gradle Scripts > build.gradle.kts (Module :app)** הוסיפו את שתי התלויות ובצעו **Sync**.

```diff
     implementation(libs.constraintlayout)
     implementation(libs.material)
+    implementation(libs.navigation.fragment)
+    implementation(libs.navigation.ui)
     testImplementation(libs.junit)
     androidTestImplementation(libs.espresso.core)
```

## 2. מכינים את המסך המתארח

ב־**app > res > layout** צרו את `fragment_first.xml`. זהו ה־`LinearLayout` של המונה בתוך `NestedScrollView`. מזהי הפקדים נשארים זהים, ולכן אותן פעולות לחיצה ימשיכו להתאים למסך.

```xml
<?xml version="1.0" encoding="utf-8"?>
<androidx.core.widget.NestedScrollView xmlns:android="http://schemas.android.com/apk/res/android"
    xmlns:tools="http://schemas.android.com/tools"
    android:layout_width="match_parent"
    android:layout_height="match_parent">

    <LinearLayout
        android:layout_width="match_parent"
        android:layout_height="wrap_content"
        android:gravity="center_horizontal"
        android:orientation="vertical"
        android:padding="16dp">

        <TextView
            android:id="@+id/textview_score"
            android:layout_width="wrap_content"
            android:layout_height="wrap_content"
            android:textSize="32sp"
            tools:text="0" />

        <Button
            android:id="@+id/button_plus"
            android:layout_width="wrap_content"
            android:layout_height="wrap_content"
            android:text="@string/score_add" />

        <Button
            android:id="@+id/button_minus"
            android:layout_width="wrap_content"
            android:layout_height="wrap_content"
            android:text="@string/score_subtract" />
    </LinearLayout>
</androidx.core.widget.NestedScrollView>
```

בנו את הפרויקט. ודאו שהמחלקה `FragmentFirstBinding` נוצרה לפני שמייבאים אותה. בינתיים המונה הישן ב־`activity_main.xml` ממשיך לעבוד.

ב־**app > kotlin+java > com.example.scorecounterlab** צרו מחלקת Java בשם `FirstFragment`. ה־Fragment יוצרת את הפריסה שלה ב־`onCreateView`, מחברת את הפקדים כשהם מוכנים ב־`onViewCreated`, ומשחררת את ההפניות אליהם ב־`onDestroyView`. שימו לב ששם ה־binding נגזר מהקובץ `fragment_first.xml`.

```java
package com.example.scorecounterlab;

import android.os.Bundle;
import android.view.LayoutInflater;
import android.view.View;
import android.view.ViewGroup;

import androidx.annotation.NonNull;
import androidx.fragment.app.Fragment;

import com.example.scorecounterlab.databinding.FragmentFirstBinding;

public class FirstFragment extends Fragment {

    private FragmentFirstBinding binding;
    private int score = 0;

    /** Creates the views for this instance of the counter screen. */
    @Override
    public View onCreateView(@NonNull LayoutInflater inflater, ViewGroup container,
                             Bundle savedInstanceState) {
        binding = FragmentFirstBinding.inflate(inflater, container, false);
        return binding.getRoot();
    }

    /** Connects the buttons and displays the current score after the views are ready. */
    @Override
    public void onViewCreated(@NonNull View view, Bundle savedInstanceState) {
        super.onViewCreated(view, savedInstanceState);
        binding.buttonPlus.setOnClickListener(v -> {
            score++;
            showScore();
        });
        binding.buttonMinus.setOnClickListener(v -> {
            score--;
            showScore();
        });
        showScore();
    }

    /** Displays the current score in the score label. */
    private void showScore() {
        binding.textviewScore.setText(String.valueOf(score));
    }

    /** Releases references to the old views when the screen's view is destroyed. */
    @Override
    public void onDestroyView() {
        super.onDestroyView();
        binding = null;
    }
}
```

{: .box-warning}
משתנה `score` שייך למונה. משתנה `binding` שייך לפקדים שנוצרו עבור המסך הנוכחי. כשמנקים את ה־binding, מפסיקים להחזיק הפניות לפקדים הישנים. תצוגה חדשה תוכל להציג שוב את ערכו הנוכחי של `score`.

**נקודת עצירה למפגש קצר.** בנו והריצו. עדיין רואים את המונה שב־Activity. כדי להשתכנע, שימו נקודת עצירה בתוך `onViewCreated` ב־`FirstFragment` והפעילו Debug. עדיין אין מי שמבקש להציג אותו.

## 3. קובעים מה ייפתח ראשון

ב־**app > res** צרו תיקיית משאבים מסוג **navigation**, ובה את הקובץ `nav_graph.xml`. `startDestination` קובע איזה יעד יוצג בפתיחה. `android:name` מצביע על המחלקה של המסך, ו־`android:label` מספק את הכותרת שלו לסרגל.

```xml
<?xml version="1.0" encoding="utf-8"?>
<navigation xmlns:android="http://schemas.android.com/apk/res/android"
    xmlns:app="http://schemas.android.com/apk/res-auto"
    android:id="@+id/nav_graph"
    app:startDestination="@id/firstFragment">

    <fragment
        android:id="@+id/firstFragment"
        android:name="com.example.scorecounterlab.FirstFragment"
        android:label="@string/app_name" />
</navigation>
```

## 4. מחברים את המארח ומפנים את הקוד הישן

{: .box-warning}
בצעו יחד את השינוי הבא בפריסה ואת השינוי ב־`MainActivity.java` ורק אז בנו שוב. ברגע שהכפתורים עוברים לפריסה של ה־Fragment, הם נעלמים מ־`ActivityMainBinding`. הקוד הישן ב־Activity עדיין מנסה לגשת אליהם.

ב־`activity_main.xml` החליפו את כל ה־`LinearLayout` הפנימי של המונה, שנמצא אחרי הסרגל, במארח הבא. השינוי הזה מעביר את הצגת המונה ל־`FirstFragment`.

```xml
    <androidx.fragment.app.FragmentContainerView
        android:id="@+id/nav_host"
        android:name="androidx.navigation.fragment.NavHostFragment"
        android:layout_width="0dp"
        android:layout_height="0dp"
        app:defaultNavHost="true"
        app:layout_constraintBottom_toBottomOf="parent"
        app:layout_constraintEnd_toEndOf="parent"
        app:layout_constraintStart_toStartOf="parent"
        app:layout_constraintTop_toBottomOf="@id/toolbar"
        app:navGraph="@navigation/nav_graph" />
```

ב־`MainActivity.java` העבירו את האחריות ללחיצות ולניקוד ל־`FirstFragment` על ידי הסרת הקוד הכפול מה־Activity. הוסיפו את החיבור של `NavController` לסרגל הכלים. `getNavController()` מקבלת את מנהל הניווט מתוך המארח שהגדרתם ב־XML.

```diff
 import androidx.core.view.ViewCompat;
 import androidx.core.view.WindowInsetsCompat;
+import androidx.navigation.NavController;
+import androidx.navigation.fragment.NavHostFragment;
+import androidx.navigation.ui.AppBarConfiguration;
+import androidx.navigation.ui.NavigationUI;

 import com.example.scorecounterlab.databinding.ActivityMainBinding;
```

```diff

     private ActivityMainBinding binding;
-    private int score = 0;
+    private AppBarConfiguration appBarConfiguration;

     @Override
```

```diff
         });

-        binding.buttonPlus.setOnClickListener(v -> {
-            score++;
-            showScore();
-        });
-        binding.buttonMinus.setOnClickListener(v -> {
-            score--;
-            showScore();
-        });
-        showScore();
+        NavController navController = getNavController();
+        appBarConfiguration = new AppBarConfiguration.Builder(navController.getGraph()).build();
+        NavigationUI.setupActionBarWithNavController(this, navController, appBarConfiguration);
     }

-    /** Displays the current score in the score label. */
-    private void showScore() {
-        binding.textviewScore.setText(String.valueOf(score));
+    /** Returns the controller from the NavHostFragment declared in activity_main.xml. */
+    private NavController getNavController() {
+        NavHostFragment host = (NavHostFragment) getSupportFragmentManager()
+                .findFragmentById(R.id.nav_host);
+        return host.getNavController();
     }
 }
```

{: .box-error}
אם פתיחת האפליקציה נכשלת אחרי הוספת המארח, בדקו ב־**Logcat** את השגיאה הראשונה שנוגעת לפרויקט. ודאו ששמו המלא של `FirstFragment` בגרף זהה לשורת `package` ולשם המחלקה שיצרתם.

{: .box-success}
הריצו שוב. סרגל הכלים והמונה אמורים לפעול בדיוק כמו בנקודת הבדיקה הקודמת. הפעם `FirstFragment` מחזיקה את הניקוד ואת כפתורי ההוספה וההפחתה. הפעילו Debug עם אותה נקודת עצירה. הפעם ודאו שהגעתם ל־`onViewCreated`, המשיכו עם **Resume** והסירו את נקודת העצירה.

## בדיקת הבנה

חבר מציע למחוק את `binding = null` כי ״הרי עוד נחזור למונה״. מה נרצה להשאיר בזיכרון, ולאילו אובייקטים כדאי לשחרר את ההפניה?

<details markdown="1"><summary>בדקו את ההסבר</summary>

כל עוד מופע ה־Fragment קיים, השדה `score` שלו יכול להחזיק את המספר. כשעץ הפקדים הישן נהרס משחררים את ה־binding שלו. אם תיווצר תצוגה חדשה, ניצור עבורה binding חדש ונציג בה שוב את הניקוד. חפשו בקוד את שלוש המתודות שמבצעות את הפעולות האלה.

[מחזור חיי התצוגה בתיעוד Android](https://developer.android.com/guide/fragments/lifecycle)

</details>

{% include android/basics-nav.md %}
