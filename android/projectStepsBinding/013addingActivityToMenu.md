---
layout: page
title: "הוספת Activities לתפריט"
subtitle: "הוספת Activities לתפריט ה- ⋮"
tags: [אנדרואיד, Menu, dots Menu, Updating Menu, Activity, Activities]
lang: he
---

{: .box-note}
נפתח את תפריט שלוש הנקודות ב־`MenuActivity` ונבחר חזרה למסך המשחק. ב[גרסה המבוססת על פרויקט שלד](/android/projectSteps/013addingActivityToMenu) קיימת מחלקת `MasterActivity`. בפרויקט שיצרנו ב־011 נוסיף את התפריט ישירות לסרגל שנשמור גם למגירה.

[חזרה ל־012: הגדרת קיצור לפירמוט קוד](/android/projectStepsBinding/012androidCodeFormatting){: data-sequence-nav="prev"}

<details markdown="1"><summary>שלושה חלקים שונים מרכיבים את התפריט</summary>

1. קובץ `res/menu/*.xml` מגדיר **מה רואים**: כותרת, מזהה וסדר של כל פריט.
2. `binding.toolbar.inflateMenu` הופך את ה־XML לאובייקטי תפריט בזמן ריצה.
3. `setOnMenuItemClickListener` מגדיר **מה קורה** לאחר לחיצה על פריט.

ה־`id` הוא החוזה בין ה־XML לקוד. טקסט הכותרת יכול להשתנות או לעבור לתרגום בלי לשנות את
ההתנהגות, אבל שינוי `android:id` מחייב לעדכן גם את ה־`if` המתאים ב־Java.

`Intent` מפורש, למשל `new Intent(this, NewActivity.class)`, אומר ל־Android בדיוק איזו
מחלקה לפתוח. הפעילות החדשה מתווספת בדרך כלל ל־back stack; לחיצה על Back מסירה אותה וחושפת
את המסך הקודם, ולא יוצרת אותו מחדש מאפס בהכרח.

</details>

## הוספת תפריט Overflow (⋮)

ב־`app > res` צרו **Android Resource Directory** מסוג `menu` ובתוכו **Menu Resource File** בשם `menu_drawer.xml`. נכין את אותו יעד שישמש אותנו במגירה. ב־`res > values > strings.xml` הוסיפו בתוך `resources` את השורה הבאה.

```xml
<string name="menu_local_game">Local Game</string>
```

זה תוכן קובץ התפריט החדש. פריט ללא סמל וללא בקשה להציגו על הסרגל יופיע בתפריט הנפתח.

```xml
<?xml version="1.0" encoding="utf-8"?>
<menu xmlns:android="http://schemas.android.com/apk/res/android">

    <item
        android:id="@+id/nav_main"
        android:title="@string/menu_local_game" />

</menu>
```

## מציגים את התפריט בסרגל

ב־`app > res > layout > activity_menu.xml` הוסיפו את הסרגל כילד של ה־ConstraintLayout הריק. שמרו את המזהה `main` ואת הגדרת `xmlns:app` בשורש.

```xml
<com.google.android.material.appbar.MaterialToolbar
    android:id="@+id/toolbar"
    android:layout_width="match_parent"
    android:layout_height="wrap_content"
    android:background="?attr/colorSurface"
    android:theme="@style/ThemeOverlay.Material3.ActionBar"
    app:layout_constraintTop_toTopOf="parent"
    app:title="@string/app_name" />
```

בנו כדי שייווצר השדה `toolbar`. ב־`shell > MenuActivity` הוסיפו `import com.example.tictacmenu.R;`. בסוף `onCreate`, אחרי סגירת המאזין לשוליים, הוסיפו את הקוד הבא.

```java
binding.toolbar.inflateMenu(R.menu.menu_drawer);
binding.toolbar.setOnMenuItemClickListener(item -> {
    if (item.getItemId() == R.id.nav_main) {
        finish();
        return true;
    }
    return false;
});
```

כאן `inflateMenu` ו־`setOnMenuItemClickListener` ממלאים את שני התפקידים שהכרנו בתחילת השיעור. `binding.toolbar` הוא רכיב במסך. `nav_main` הוא מזהה של פריט בתפריט ולכן ניגשים אליו דרך `R.id`.

{: .box-success}
פתחו Open menu ואז ⋮ ובחרו Local Game. מדוע `finish()` מספיק? מסך המשחק כבר נמצא מתחת לתפריט. לחצו חזרה וודאו שאין עותק נוסף של המסך. בשיעור הבא נשנה את מסך הפתיחה ואז נצטרך ליצור את המשחק בעזרת Intent.

## המשך

- [014a - יצירת תפריט מגירה מבוסס Fragments](/android/projectStepsBinding/014a.creatingFragmentsMenu){: data-sequence-nav="next"}

<!-- gemini-tutor-links:start -->
<div markdown="1" class="hebrew">

## מורה־עזר ב־Gemini

{: .box-note}
[פתחו את Gem: מורה דרך: מסכים ותפריט TicTacMenu](https://gemini.google.com/gem/1_OcLkkcviNOaC_l65AYtNnlbYY9mj_cz?usp=sharing) כדי לקבל רמזים, שאלות אבחון והסברים המתאימים לשלב שבו אתם נמצאים.

</div>
<!-- gemini-tutor-links:end -->
