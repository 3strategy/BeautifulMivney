---
layout: page 
title: "פרק 6 – מחלקת BinNode⟨T⟩ ועצים בינאריים"
subtitle: "מבנה עץ בינארי, מסלולים וטרוורסות"
tags: [BinNode, עץ בינארי, עצים, חיפוש, טרוורסה, ג'נריקס, סרטוני עצים בינאריים]
mathjax: true
lang: he
---

[הקודם — מחסנית]({{ '/mivney/4stack/Chapter4/' | relative_url }}){: data-sequence-nav="prev"} · [הבא — שאלות בגרות לפי נושא]({{ '/bagruyot/' | relative_url }}){: data-sequence-nav="next"}

{: .box-note}
בחוליה מסוג `Node<T>` עקבנו אחרי קישור אחד. בצומת מסוג `BinNode<T>` יש שני קישורים, אחד לשמאל ואחד לימין. כל קישור מפנה לשורש של תת־עץ או מכיל `null`. ניעזר במה שלמדנו על `Queue<T>` ועל `Stack<T>` כדי להבין את סדר הביקור בצמתים ואת סדר החזרה מהקריאות הרקורסיביות.

**שאלה לצפייה** · בתור פוגשים את 5 לפני 9. מדוע בספירה הרקורסיבית מגיעים קודם ל־9? עקבו אחרי הערך שנשמר בקריאה של 8 בזמן שהפעולה עוברת לתת־העץ הימני.

{% include lesson-player.html id="mivney/binnode" lang=page.lang %}

[הקובץ Unit4.dll זמין להורדה כאן](/assets/Unit4.dll)


<!-- Source: Boston University – Binary Tree notes -->
<!-- https://www.cs.bu.edu/courses/cs112/old/22spring/labs/lab11.html -->

## הגדרת עץ בינארי



עץ בינארי הוא מבנה נתונים שבו כל צומת מחזיק:

{: .leafify}
- ערך
- מצביע **Left**
- מצביע **Right**

אם לצומת אין ילד שמאלי או ימני אז המצביע המתאים הוא `null`. בראש העץ נמצא צומת השורש (root), וכל צומת יכול להוות שורש של תת‑עץ.


### מימוש מחלקת `BinNode<T>`


<details markdown="1">
<summary>מימוש אפשרי עם תכונת C# אמיתיות. (אסור לשימוש)</summary>

ב‑#C ניתן היה לממש מחלקה גנרית עבור עץ בינארי באופן הבא:

```csharp
public class BinNode<T>
{
    public T Value { get; set; }
    public BinNode<T> Left { get; set; }
    public BinNode<T> Right { get; set; }

    public BinNode(T value, BinNode<T> left = null, BinNode<T> right = null)
    {
        Value = value;
        Left = left;
        Right = right;
    }
}
```
</details>

**המימוש הרשמי שבו נשתמש** הוא זה:
<details markdown="1">
<summary>מימוש רשמי</summary>

```csharp
public class BinNode<T>
{
    private T value;
    private BinNode<T> left;
    private BinNode<T> right;

    //-----------------------------------
    //constructors
    public BinNode(T value)
    {
        this.value = value;
        this.left = null;
        this.right = null;
    }
    public BinNode(BinNode<T> left, T value, BinNode<T> right)
    {
        this.value = value;
        this.left = left;
        this.right = right;
    }
    //-----------------------------------
    //getters
    public T GetValue()
    {
        return value;
    }
    public BinNode<T> GetLeft()
    {
        return this.left;
    }
    public BinNode<T> GetRight()
    {
        return this.right;
    }
    //-----------------------------------
    //setters
    public void SetValue(T value)
    {
        this.value = value;
    }
    public void SetLeft(BinNode<T> left)
    {
        this.left = left;
    }

    public void SetRight(BinNode<T> right)
    {
        this.right = right;
    }
    //-----------------------------------
    //returns true if this.left is not null, else returns false
    public bool HasLeft()
    {
        return (this.left != null);
    }
    //returns true if this.right is not null, else returns false
    public bool HasRight()
    {
        return (this.right != null);
    }
    //-----------------------------------
    //ToString
    public override string ToString()
    {
        return "(" + left + " " + value + " " + right + ")";
    }
}
```
</details>

בבנאי המקבל שלושה פרמטרים מעבירים תחילה את הילד השמאלי, אחריו את ערך הצומת ולבסוף את הילד הימני. כשילד חסר, הקישור המתאים הוא `null`. צומת ששני הקישורים שלו ריקים נקרא **עלה**.

### רקורסיה בעץ בינארי · מה חוזר מכל קריאה?

`Count` מקבלת שורש ומחזירה את מספר הצמתים בתת־העץ שלו. לפני שמפעילים פעולה על הצומת בודקים אם הגענו לעץ ריק. בכל ירידה נשארים פחות צמתים, ולכן בסופו של דבר מגיעים לתנאי העצירה.

```csharp
static int Count(BinNode<int> t)
{
    if (t == null) return 0;
    int left = Count(t.GetLeft());
    int right = Count(t.GetRight());
    return 1 + left + right;
}
```

<details markdown="1"><summary>מעקב ידני אחרי ארבעת הצמתים בסרטון</summary>

```csharp
var nine = new BinNode<int>(9);
var five = new BinNode<int>(5);
var three = new BinNode<int>(nine, 3, null);
var root = new BinNode<int>(three, 8, five);
Console.WriteLine(Count(root));
```

התור מוציא צמתים לפי סדר הכניסה, רמה אחרי רמה. בקריאות הרקורסיביות מחסנית הקריאות שומרת לכל קריאה את המשתנים המקומיים שלה ואת המקום שבו תמשיך. הקריאה של 8 ממתינה עד שכל הצד השמאלי יסיים, כולל 9. רק אז היא פונה ל־5.

| סדר החזרה מהצמתים | `left` | `right` | `1 + left + right` |
|---:|:---:|:---:|:---:|
| 9 | 0 | 0 | 1 |
| 3 | 1 | 0 | 2 |
| 5 | 0 | 0 | 1 |
| 8 | 2 | 1 | 4 |

חמש קריאות נוספות קיבלו `null` והחזירו 0. לכן היו תשע קריאות בסך הכול. בקריאה של 8 הערך של `left` נשאר 2 גם בזמן שהקריאה של 5 קיבלה 0 משמאל.

</details>

<details markdown="1"><summary>תרגול · מה יחזירו שלוש הפעולות אם נשאיר רק את השורש 8?</summary>

`Count` תחזיר 1, `Sum` תחזיר 8 ו־`IsFull` תחזיר `true`. השורש הוא עלה, וכל אחת משלוש הפעולות תגיע פעמיים ל־`null`. כעת נסו להסביר מדוע בעץ המקורי `IsFull` לא מגיעה לצומת 5.

```csharp
static int Sum(BinNode<int> t)
{
    if (t == null) return 0;
    int left = Sum(t.GetLeft());
    int right = Sum(t.GetRight());
    return t.GetValue() + left + right;
}

static bool IsFull(BinNode<int> t)
{
    if (t == null) return true;
    if (t.HasLeft() != t.HasRight())
        return false;
    return IsFull(t.GetLeft())
        && IsFull(t.GetRight());
}
```

בעץ המקורי סכום הערכים הוא `8 + 12 + 5 = 25`. לצומת 3 יש ילד אחד, ולכן הבדיקה משמאל מחזירה `false`. האופרטור `&&` מאפשר לסיים את הבדיקה בשורש בלי להפעיל את הקריאה מימין.

</details>

להשוואה בין עץ מלא, עץ כמעט מושלם ועץ מושלם ראו [סוגי עצים בינאריים]({{ '/mivney/6binnode/binary_tree_full_complete_perfect/' | relative_url }}).

### טרוורסות בסיסיות

קיימות שלוש דרכי מעבר עיקריות על עץ בינארי:

| אלגוריתם|  שם הטרוורסה  | Order |
| --- | --- | --- |
| בקר בצומת ⟵ עבור לעץ השמאלי ⟵ עבור לעץ הימני | **Preorder** | root, left, right |
| בקר בעץ השמאלי ⟵ בקר בצומת ⟵ בקר בעץ הימני | **Inorder** | left, root, right |
|בקר בעץ השמאלי ⟵ בקר בעץ הימני ⟵ בקר בצומת | **Postorder** |  left, right, root |
{: .table-rl}

```csharp
// טרוורסה Inorder ב‑#C
public static void Inorder<T>(BinNode<T> root)
{
    if (root == null)
        return;
    Inorder(root.GetLeft());
    Console.WriteLine(root.GetValue());
    Inorder(root.GetRight());
}
```

הקוד מדגים טרוורסה inorder: הוא עובר קודם לתת‑עץ שמאלי, מדפיס את הערך של הצומת ואז עובר לתת‑עץ ימני.

### דיאגרמה – עץ בינארי

<div class="mermaid">
graph TD
    A[8] --> B[3]
    A --> C[10]
    C ~~~ K[" "]
    C --> H[14]
    H ~~~ P[" "]
    H --> I[13]:::leaf
    B --> D[1]:::leaf
    B --> E[6]
    E --> F[4]:::leaf
    E --> G[7]:::leaf
    style K fill:none,stroke:none
    style P fill:none,stroke:none

</div>

בדוגמה זו כל צומת מחזיק ערך מספרי. צמתים משמאל קטנים מהשורש, וצמתים מימין גדולים – תכונה אופיינית לעצים בינאריים של חיפוש.

## פעולות שלא קיימות אך נחמד לכתוב עבור BinNode

| תפקיד | Method |
| --- | --- |
| מוסיף ערך חדש לעץ תוך שמירה על סדר (בעץ חיפוש בינארי) | `Insert(BinNode<T> root, T value)` |
|  מחפש ערך בעץ ומחזיר אמת אם נמצא |`bool Contains(BinNode<T> root, T value)` |
|  טרוורסה preorder – הדפסת הערכים בסדר root,left,right |`void Preorder(BinNode<T> root)` |
| טרוורסה inorder – הדפסת הערכים בסדר left,root,right | `void Inorder(BinNode<T> root)` |
| טרוורסה postorder – הדפסת הערכים בסדר left,right,root | `void Postorder(BinNode<T> root)` |
| מחזיר את גובה העץ (מספר הקצוות הארוך ביותר מהשורש לעלים) |  `int Height(BinNode<T> root)` |
{: .table-rl}

### דגשים לעבודה עם עצים

{: .alefbet}
1. עצים בינאריים של חיפוש דורשים שסדר ההכנסה ישמור על כך שכל ערך בצד השמאלי קטן מהשורש וכל ערך בצד הימני גדול ממנו.
2. גובה עץ הוא מספר הקצוות במסלול הארוך ביותר מהשורש עד לאחד העלים. לכן עץ שמורכב רק מהשורש הוא בגובה 0.
3. גובה עץ מאוזן הוא בערך $$log_2n$$, ולכן פעולות חיפוש והכנסה בעץ מאוזן הן $$O(log n)$$. אם העץ אינו מאוזן, פעולות אלו עלולות להתדרדר ל‑$$O(n)$$.
4. ניתן להשתמש במחסנית או תור כדי לבצע טרוורסות בצורה איטרטיבית. לא בטוח למה שמישהו יעשה כזה דבר

<details markdown="1">
<summary>טרוורסה איטרטיבית (בלי רקורסיה)</summary>

נראה כמה סוגים של טרוורסה איטרטיבית (בלי רקורסיה). למרות כל הדוגמאות - עדיף ברקורסיה.

1. טרוורסה ברוחב (Level-Order / BFS) בעזרת Queue
    הרעיון:
    שמים את השורש בתור, ואז כל פעם מוציאים חוליה מהתור, מדפיסים את הערך שלה, ומכניסים את ילדיה (שמאל, ימין) לסוף התור.

    ```csharp
    public static void BfsTraverse<T>(BinNode<T> root)
    {
        if (root == null)
            return;

        Queue<BinNode<T>> q = new Queue<BinNode<T>>();
        q.Insert(root); // מכניסים את השורש לתור

        while (!q.IsEmpty())
        {
            BinNode<T> node = q.Remove();   // מוציאים חוליה מהתור
            Console.WriteLine(node.GetValue());

            if (node.HasLeft())
                q.Insert(node.GetLeft());   // מכניסים בן שמאל
            if (node.HasRight())
                q.Insert(node.GetRight());  // מכניסים בן ימין
        }
    }
    ```

    זה עובר על העץ לפי שכבות: קודם שורש, אחר כך כל הילדים שלו, אחר כך הנכדים, וכו’.

    ---

2. טרוורסה בעומק (DFS Pre-Order) בעזרת Stack

    כאן נעשה Pre-Order (שורש → שמאל → ימין), אבל **איטרטיבי**.

    הרעיון:
    שמים את השורש במחסנית; כל פעם מוציאים חוליה מהמחסנית, מדפיסים אותה, ואז דוחפים קודם את הימני ואחר כך את השמאלי – כדי שהשמאלי ייצא ראשון.

    ```csharp
    public static void PreOrderIterative<T>(BinNode<T> root)
    {
        if (root == null)
            return;

        Stack<BinNode<T>> s = new Stack<BinNode<T>>();
        s.Push(root);

        while (!s.IsEmpty())
        {
            BinNode<T> node = s.Pop();
            Console.WriteLine(node.GetValue()); // "שורש"

            if (node.HasRight())
                s.Push(node.GetRight()); // דוחפים קודם ימין
            if (node.HasLeft())
                s.Push(node.GetLeft());  // ואז שמאל – ייצא ראשון
        }
    }
    ```

3. טרוורסה In-Order איטרטיבית בעזרת Stack

    In-Order קלאסי (שמאל → שורש → ימין):

    ```csharp
    public static void InOrderIterative<T>(BinNode<T> root)
    {
        Stack<BinNode<T>> s = new Stack<BinNode<T>>();
        BinNode<T> curr = root;

        while (curr != null || !s.IsEmpty())
        {
            while (curr != null)
            {
                s.Push(curr);
                curr = curr.GetLeft();  // יורדים שמאלה עד הסוף
            }

            curr = s.Pop();
            Console.WriteLine(curr.GetValue()); // שורש

            curr = curr.GetRight(); // עוברים לתת־עץ ימני
        }
    }
    ```

</details>



## תרגול וקישורים

**ממש אל תנסו** לממש פונקציות המחדירות ערך לעץ בינארי ושמירתו כעץ חיפוש. נסו לכתוב פונקציה שמחזירה את מספר העלים בעץ. תרגילים נוספים זמינים ב־[CodeClassroom](https://codeclassroom.io/).

## פלייליסט

[סרטוני עצים בינאריים ב-YouTube](https://www.youtube.com/playlist?list=PLCvqGFEDirCU)
