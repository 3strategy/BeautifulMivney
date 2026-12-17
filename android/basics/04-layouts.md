---
layout: page
title: "4 · מי קובע את רוחב הכפתור?"
subtitle: "פריסות XML · משווים שני כפתורים באותו מסך"
permalink: /android/basics/04-layouts/
menu_set: android
lang: he
lesson: 4
full-width: true
tags: [Android, Java, י״א, XML, LinearLayout, ConstraintLayout]
---

{% include android/basics-nav.md opening=true %}

ודאו שכפתור ההוספה חזר לכיתוב המקורי אחרי הניסוי. פתחו את `activity_main.xml` ב־**app > res > layout** ובחרו **Split**. קיבלתם בקשה להרחיב את אזור הלחיצה על **הוספת נקודה**. הכפתור השני צריך להישאר בגודל הרגיל. לפני שנוגעים בקוד, הצביעו ב־**Component Tree** על הרכיב שהייתם משנים.

## שני מכלים, שתי החלטות

```text
ConstraintLayout (main)
└── LinearLayout
    ├── TextView (textview_score)
    ├── Button   (button_plus)
    └── Button   (button_minus)
```

`ConstraintLayout` מציב את המכל שבתוכו לפי **אילוצים**, קשרים בין קצוות של רכיבים. `LinearLayout` מסדר את שלושת הילדים שלו בזה אחר זה. בתצוגת העץ שני הכפתורים הם אחים. שינוי הרוחב של אחד מהם משאיר את הוראות הרוחב של השני כפי שהיו.

| מה מצאתם ב־XML? | מה זה אומר במסך הזה? |
|---:|---:|
| `0dp` ברוחב של `LinearLayout` | שני הקצוות שלו קשורים להורה באמצעות `start` ו־`end`. הרוחב נקבע לפי המרחק ביניהם. |
| `padding="16dp"` | נשאר רווח פנימי בין שולי המכל לבין הפקדים. |
| `orientation="vertical"` | כל ילד מקבל שורה משלו, לפי הסדר בקובץ. |
| `gravity="center_horizontal"` | ילד צר ממורכז לרוחב בתוך המכל. |

**מדוע המספר נמדד ב־`sp` והרווח ב־`dp`?** גודל הטקסט צריך להתאים להעדפות הקריאה של המשתמש גם כשהמרחק בין הכפתורים נשאר קבוע. לכן במונה הגדרנו לגופן `32sp` ולריווח הפנימי `16dp`.

## ניסוי · משנים מאפיין אחד

`wrap_content` מבקש מקום שמתאים לתוכן הכפתור ולריווח שלו. `match_parent` מבקש את כל השטח הזמין לו אצל ההורה. סמנו על שרטוט של המסך איפה לדעתכם יסתיים הכפתור לאחר השינוי.

{% code_diff %}
         <Button
             android:id="@+id/button_plus"
-            android:layout_width="wrap_content"
+            android:layout_width="match_parent"
             android:layout_height="wrap_content"
             android:text="@string/score_add" />
{% endcode_diff %}

1. החליפו רק את הרוחב של `button_plus`. השוו אותו לשכנו בתצוגה המקדימה. בחרו מכשיר צר יותר בתפריט המכשירים של התצוגה המקדימה ובדקו שוב.
2. לחצו **Run**. געו סמוך לקצה של כפתור ההוספה, רחוק מהטקסט אבל בתוך הכפתור. הפחיתו נקודה ובדקו שחזרתם ל־0.
3. מצאו את `binding.buttonPlus` ב־Java. מדוע הלחיצה ממשיכה לפעול גם אחרי שהרוחב השתנה?

<details markdown="1"><summary>למה הכפתור נשאר רחוק מהקצוות?</summary>

{% include android/counter-comparison.html before="רוחב לפי התוכן" after="רוחב לפי ההורה" image="wide" alt="כפתור ההוספה התרחב וכפתור ההפחתה נשאר צר" %}

המכל מגיע משמאל לימין בזכות האילוצים שלו. כל ילד מקבל רק את השטח הפנימי שנשאר אחרי ה־`padding`. המזהה נשאר `button_plus`, ולכן `binding.buttonPlus` עדיין מפנה לכפתור ההוספה בפריסה שניפחנו בהרצה החדשה.

</details>

## אתגר תכנון

רוצים להרחיב את שני הכפתורים בלי להרחיב את תווית הניקוד. אילו שתי שורות הייתם משנים? הראו גם שורה אחת ששינוי שלה היה משפיע על כל הילדים.

{: .box-success}
**מחזירים את הפרויקט למצב המשותף.** החזירו ל־`button_plus` את `wrap_content` והריצו. שני הכפתורים שוב ממורכזים, וכל לחיצה משנה את הניקוד בנקודה אחת.

לעיון ב[מצגת הפריסות של אלון, עמודים 2–6]({{ '/android/alon/03.Layouts.pdf' | relative_url }}#page=2) וב[מדריך האילוצים של Android](https://developer.android.com/develop/ui/views/layout/constraint-layout).

{% include android/basics-nav.md %}
