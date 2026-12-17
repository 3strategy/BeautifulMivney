---
layout: page
title: "אנדרואיד בכיתה י״א"
subtitle: "עשרה שיעורים ממונה נקודות ועד אפליקציה עם שני מסכים"
permalink: /android/basics/
menu_set: android
lang: he
tags: [Android, Java, XML, י״א, מתחילים]
full-width: true
---

במשחק בין שתי קבוצות הגענו ל־3 נקודות. פתחנו את ההוראות וחזרנו. האם עדיין נראה 3? ומה יקרה אם נסובב את הטלפון? כדי לענות נבנה מונה ונעקוב אחרי הניקוד מהלחיצה ועד להצגה מחדש של המסך.

{: .box-note}
**עשרה שיעורים, שני פרויקטים.** בוחרים **New Project** פעמיים בלבד. בשיעור 1 יוצרים את `ScoreCounter` בתבנית **Basic Views Activity** ושומרים אותו להשוואה. בשיעור 2 יוצרים בתיקייה נפרדת את `ScoreCounterLab` בתבנית **Empty Views Activity**. **בשיעורים 3–10 פותחים בכל פעם את אותו `ScoreCounterLab`** וממשיכים מהשיעור הקודם. בשני הפרויקטים עובדים ב־Java וב־XML.

| שיעור | מה פותחים? | השאלה שלנו | מה נוכל להדגים בסוף |
|---:|---:|---:|---:|
{% for item in site.data.android_basics %}| [{{ forloop.index }} · {{ item.title }}]({{ item.url | relative_url }}) | {% if item.template %}**פרויקט חדש**{% else %}ממשיכים{% endif %} · `{{ item.project }}` | {{ item.question }} | {{ item.task }} |
{% endfor %}{: .android-basics-map}

<style>
@media (max-width: 48rem) {
  .android-basics-map thead {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
  }
  .android-basics-map tbody, .android-basics-map tr, .android-basics-map td { display: block; }
  .android-basics-map tr { padding: .6rem .75rem; }
  .android-basics-map td { padding: .12rem 0; border: 0; }
  .android-basics-map td:first-child { font-weight: bold; }
  .android-basics-map td:nth-child(2) { font-size: .9em; }
  .android-basics-map td:nth-child(3) { margin-top: .35rem; font-weight: bold; }
}
</style>

## למה בסדר הזה?

- **1–3 · מהכפתור אל הקוד.** בתבנית הראשונה אפשר להגיע מהר ללחיצה שעובדת. בבנייה השנייה כבר מכירים את התוצאה הצפויה ולכן קל לזהות איזו עבודה עשתה התבנית.
- **4–6 · משנים דבר אחד בכל פעם.** חוקרים מה קובע את המיקום, מה מעדכן את הטקסט ולכמה זמן נשמר המספר. בסוף כל ניסוי מחזירים את המונה העובד של שיעור 2.
- **7–10 · מי אחראי לכל חלק?** כשמוסיפים מסך הוראות מתגלה הצורך במסגרת קבועה ובתוכן מתחלף. בכל שלב בודקים שגם מה שכבר עבד ממשיך לעבוד.

<details markdown="1"><summary>איך מחלקים את הזמן בכיתה?</summary>

שיעור כאן הוא נושא שאפשר לפרוס על כמה מפגשים. בשיעור 1 אפשר לעצור אחרי הופעת ה־0, ובשיעור 8 אחרי בניית הפריסה והמחלקה ולפני החלפת התוכן ב־Activity. בשיעורים 3–6 כדאי לעבוד בזוגות. תלמיד אחד מנבא ומסביר והשני מפעיל ובודק, ואז מחליפים תפקידים.

לפני שעוברים לשיעור הבא, הראו תוצאה באמולטור, הצביעו על השורה שגרמה לה והציעו שינוי קטן שיבדוק את ההסבר. זו דרך לתרגל את האחריות לקוד שנדונה ב[מפגש הפתיחה של זאב]({{ '/android/zeev/meetings/' | relative_url }}#id-meeting-1-opening).

</details>

[כל מסלולי Android]({{ '/android/' | relative_url }}) · [חיפוש לפי נושא]({{ '/android/topics-index' | relative_url }})
