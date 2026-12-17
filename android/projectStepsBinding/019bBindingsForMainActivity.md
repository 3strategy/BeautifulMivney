---
layout: page
title: "019b - View Binding ב-MainActivity"
subtitle: "מהלך מקומי, הודעה מהשרת ושתי פעילויות שמשתפות פריסה"
tags: [אנדרואיד, Android, View Binding, Java, TicTacToe, gitignore]
lang: he
full-width: true
---

[חזרה ל־019a: בדיקת מסך הכניסה](/android/projectStepsBinding/019a.BindingInsteadOfFindByID){: data-sequence-nav="prev"}

## מי מקבל את הלחיצה?

ב־[016](/android/projectStepsBinding/016.TicTacToeSignalR) חיברנו את Connect למאזין דרך `binding.buttonConnect`. ב־[017](/android/projectStepsBinding/017DuplicateAndAddActivityToMenu) שכפלנו את המסך והחזרנו את העותק למשחק מקומי.

1. מצאו את שתי הקריאות ל־`ActivityMainBinding.inflate`. האם הן מחזירות אותו אובייקט? פתחו את שני המסכים ובדקו היכן רואים את `connectionPanel`.
2. מדוע אפשר להשאיר את `android:onClick="onCellClick"` בתשעת התאים, אבל מסוכן לשים `android:onClick="onConnectClick"` בכפתור המשותף?
3. השוו לחיצה מקומית שמקבלת `View` להודעת רשת שמכילה רק `row,col,player`. הציבו נקודות עצירה ב־`onCellClick` וב־`buttonFor`. מי משני המסלולים צריך לאתר את הכפתור לפי קואורדינטות?

<details markdown="1"><summary>בדיקת התשובות</summary>

כל Activity מנפחת עץ נפרד. ב־Main2Activity הסתרנו את שורת החיבור. בשתי המחלקות קיימת הפעולה הציבורית `onCellClick(View)`. רק MainActivity מחברת את Connect לפעולה הפרטית שלה. בהודעת רשת אין View שנלחץ על המכשיר המקבל, ולכן `buttonFor` בוחרת את הכפתור מתוך ה־binding שלו.

</details>


## העיקרון החשוב: `R.id` הוא מספר, binding הוא אובייקט
`R.id.button00` הוא מזהה משאב מסוג `int`. השדה `binding.button00` הוא כבר הכפתור. השוו את סוג ההחזרה של `buttonFor` לטיפוס האיברים במערך של `resetBoard`.


{: .box-note}
**כלל אצבע:** אם הקוד צריך *לבצע פעולה על View*, השתמשו ב-`binding.someView`. אם API חיצוני דורש במפורש מזהה משאב, כגון `int @IdRes`, העבירו לו `R.id.some_view` ולא את שדה ה-binding.

## בדיקה

בנו והריצו. התחברו מאותו מסך בשני מכשירים לאותו שרת. לחצו על תא 01 ובדקו שהסימן מופיע גם במכשיר השני בתא 01. אם התקבלה הודעה חוזרת אצל השולח, ודאו שהתור לא מתחלף פעמיים. ללא שרת אפשר לבדוק את בחירת הכפתור ב־Debugger בעזרת `buttonFor(0, 1) == binding.button01` כאשר עוצרים ב־MainActivity אחרי יצירת התצוגה.

## השיעור הבא

- [019c - View Binding ב-Fragments וב-MenuActivity]({{ '/android/projectStepsBinding/019c.BindingForFragmentsAndMenuActivity' | relative_url }}){: data-sequence-nav="next"}

<!-- gemini-tutor-links:start -->
<div markdown="1" class="hebrew">

## מורה־עזר ב־Gemini

{: .box-note}
[פתחו את Gem: מעבדת TicTacToe: Model, View Binding ועיצוב](https://gemini.google.com/gem/1qSk94HvFDYbgXmtbkEl6GK_FoTZnwjmU?usp=sharing) כדי לקבל רמזים, שאלות אבחון והסברים המתאימים לשלב שבו אתם נמצאים.

</div>
<!-- gemini-tutor-links:end -->
