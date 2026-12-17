---
layout: page
title: "9 · מסך הוראות וחזרה למונה"
subtitle: "מחסנית הניווט · פותחים יעד וחוזרים בשלוש דרכים"
permalink: /android/basics/09-navigation/
menu_set: android
lang: he
lesson: 9
full-width: true
tags: [Android, Java, י״א, Fragments, Navigation, Back]
---

{% include android/basics-nav.md %}

פתחו את `ScoreCounterLab` משיעור 8. ודאו שהמונה מופיע בתוך `FirstFragment`. נרצה לפתוח את ההוראות כשיש לנו 2 נקודות ולחזור בדיוק לאותו משחק. האם כדאי ליצור מונה חדש בלחיצה על חזרה?

## מה נשאר במחסנית?

חשבו על ערמת כרטיסים שבה רואים את הכרטיס העליון. בפתיחה הכרטיס היחיד הוא המונה. `navigate` מוסיפה יעד לראש המחסנית. `popBackStack` מסירה את היעד העליון וחושפת את הקודם. הרשימה הבאה מציגה יעדים בסדר הכניסה, מהישן לחדש.

| פעולה | מה נמצא במחסנית? | מה רואים? |
|---:|---:|---:|
| שתי לחיצות על הוספה | מונה | 2 |
| פתיחת ההוראות | מונה, הוראות | איך משחקים |
| סגירת ההוראות | מונה | נסו לחזות לפני ההרצה |

{% if site.lesson_player.published contains "mivney/navigation" %}
בסרטון עקבו בנפרד אחרי `FirstFragment` ואחרי התצוגה שלו. מה מהם נוצר מחדש בחזרה מההוראות? לקריינות באנגלית או ברוסית בחרו **English** או **Русский** בתפריט **שפה**.

{% include lesson-player.html id="mivney/navigation" lang=page.lang cinematic=true %}
{% endif %}

## 1. יוצרים את מסך ההוראות

הוסיפו ל־`strings.xml` את הכותרת והטקסט של מסך ההוראות ואת תווית כפתור החזרה.

```diff
     <string name="score_add">הוספת נקודה</string>
     <string name="score_subtract">הפחתת נקודה</string>
+    <string name="rules_title">איך משחקים</string>
+    <string name="rules_text">לחצו על הוספת נקודה כדי להעלות את הניקוד ועל הפחתת נקודה כדי להוריד אותו.</string>
+    <string name="return_to_score">חזרה למונה</string>
 </resources>
```

צרו את `fragment_second.xml` ב־**app > res > layout**. חפשו בפריסה את הרכיב שיאפשר לחזור למונה.

```xml
<?xml version="1.0" encoding="utf-8"?>
<LinearLayout xmlns:android="http://schemas.android.com/apk/res/android"
    android:layout_width="match_parent"
    android:layout_height="match_parent"
    android:orientation="vertical"
    android:padding="16dp">

    <TextView
        android:layout_width="match_parent"
        android:layout_height="wrap_content"
        android:text="@string/rules_text" />

    <Button
        android:id="@+id/button_back"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:layout_marginTop="16dp"
        android:text="@string/return_to_score" />

</LinearLayout>
```

בנו את הפרויקט כדי שתיווצר `FragmentSecondBinding`. כעת צרו את `SecondFragment.java` לצד `FirstFragment.java` בחבילה של הפרויקט. שימו לב איזו קריאה תתבצע בלחיצה על `button_back`.

```java
package com.example.scorecounterlab;

import android.os.Bundle;
import android.view.LayoutInflater;
import android.view.View;
import android.view.ViewGroup;

import androidx.annotation.NonNull;
import androidx.fragment.app.Fragment;
import androidx.navigation.fragment.NavHostFragment;

import com.example.scorecounterlab.databinding.FragmentSecondBinding;

public class SecondFragment extends Fragment {

    private FragmentSecondBinding binding;

    /** Creates the views for the instructions screen. */
    @Override
    public View onCreateView(@NonNull LayoutInflater inflater, ViewGroup container,
                             Bundle savedInstanceState) {
        binding = FragmentSecondBinding.inflate(inflater, container, false);
        return binding.getRoot();
    }

    /** Returns to the counter that is already on the navigation back stack. */
    @Override
    public void onViewCreated(@NonNull View view, Bundle savedInstanceState) {
        super.onViewCreated(view, savedInstanceState);
        binding.buttonBack.setOnClickListener(v ->
                NavHostFragment.findNavController(this).popBackStack());
    }

    /** Releases references to the views of the instructions screen. */
    @Override
    public void onDestroyView() {
        super.onDestroyView();
        binding = null;
    }
}
```

## 2. מחברים את היעדים

בשלב הזה הפריסה והמחלקה מוכנות, אבל אין עדיין דרך להגיע אליהן. כדי לפתוח מסך צריך להגדיר לאן אפשר להגיע ומה יוזם את המעבר.

ב־`nav_graph.xml` הוסיפו את היעד השני ופעולה שמובילה אליו מהיעד הראשון. המזהה של ה־`action` ישמש את הקוד של כפתור ההוראות.

```diff
         android:id="@+id/firstFragment"
         android:name="com.example.scorecounterlab.FirstFragment"
-        android:label="@string/app_name" />
+        android:label="@string/app_name">
+        <action
+            android:id="@+id/action_first_to_second"
+            app:destination="@id/secondFragment" />
+    </fragment>
+
+    <fragment
+        android:id="@+id/secondFragment"
+        android:name="com.example.scorecounterlab.SecondFragment"
+        android:label="@string/rules_title" />
 </navigation>
```

ב־`fragment_first.xml` הוסיפו את כפתור **איך משחקים** אחרי כפתור ההפחתה. ב־`FirstFragment.java` חברו אותו בעזרת `navigate`.

```diff
             android:layout_height="wrap_content"
             android:text="@string/score_subtract" />
+
+        <Button
+            android:id="@+id/button_rules"
+            android:layout_width="wrap_content"
+            android:layout_height="wrap_content"
+            android:layout_marginTop="16dp"
+            android:text="@string/rules_title" />
     </LinearLayout>
 </androidx.core.widget.NestedScrollView>
```

```diff
 import androidx.annotation.NonNull;
 import androidx.fragment.app.Fragment;
+import androidx.navigation.fragment.NavHostFragment;

 import com.example.scorecounterlab.databinding.FragmentFirstBinding;
```

```diff
             showScore();
         });
+        binding.buttonRules.setOnClickListener(v ->
+                NavHostFragment.findNavController(this).navigate(R.id.action_first_to_second));
         showScore();
     }
```

## 3. מטפלים בחץ שעל הסרגל

**Back** של המכשיר חוזר בהיסטוריית הניווט. **Up** בסרגל מוביל מעלה בהיררכיית היישום. במסלול הקצר שלנו שניהם מובילים מההוראות למונה. כפתור **חזרה למונה** הוא כפתור שלנו ובו בחרנו במפורש להסיר יעד מהמחסנית.

ב־`MainActivity.java` הוסיפו את `onSupportNavigateUp()` כדי שחץ **Up** בסרגל יפעיל את מנהל הניווט. שם היעד הנוכחי מגיע מה־`label` בגרף.

```diff
     }

+    /** Handles the app bar's Up arrow using the same navigation graph as Back. */
+    @Override
+    public boolean onSupportNavigateUp() {
+        return NavigationUI.navigateUp(getNavController(), appBarConfiguration)
+                || super.onSupportNavigateUp();
+    }
+
     /** Returns the controller from the NavHostFragment declared in activity_main.xml. */
     private NavController getNavController() {
```

{: .box-success}
הריצו ובדקו. העלו את המונה ל־2, פתחו **איך משחקים** ובדקו שהכותרת משתנה. חזרו למונה בעזרת הכפתור שבמסך וודאו שעדיין מוצג 2. חזרו על הבדיקה עם חץ **Up** בסרגל ועם **Back** של Android. לחיצה נוספת על הוספה אמורה להציג 3.

<details markdown="1">
<summary>שאלת הבנה על החזרה למונה</summary>

למה במסך ההוראות קראנו ל־`popBackStack()`? המונה שממנו הגענו כבר נמצא במחסנית. סגירת מסך ההוראות מחזירה אותנו אליו. מעבר נוסף ליעד של המונה היה פותח מופע נוסף ומוסיף תחנה למחסנית.

</details>

## חוזרים לניסוי משיעור 6

פתחו שוב את ההוראות וחזרו בעזרת הכפתור. **בלי לסובב את המכשיר**, השוו למספר שהיה קודם. כעת סובבו את המכשיר במונה. האם חזרה מההוראות מוכיחה שהניקוד נשמר גם ביצירה מחדש של ה־Activity?

<details markdown="1"><summary>איך מבחינים בין המצבים?</summary>

בחזרה מההוראות מופע המונה יכול להישאר במחסנית ולהציג את השדה שלו בתצוגה חדשה. בסיבוב שגורם ליצירה מחדש נוצר גם מופע חדש של `FirstFragment`. לא כתבנו קוד ששומר ומשחזר את `score` למופע החדש. [להעמקה במחסנית הניווט](https://developer.android.com/guide/navigation/backstack).

</details>

{% include android/basics-nav.md %}
