---
layout: page
full-width: true
title: "דף עזר ב־Unit4 — חוליות, תור ועץ בינארי"
description: "דוגמאות קוד ב־C# לעדכון שרשרת מכוניות, תור ציונים ועץ בינארי."
tags: [Unit4, Node, Queue, BinNode, CSharp]
lang: he
---

<style>
main h2 { margin: .8em 0 .35em; font-size: 1.4rem; }
@media screen {
  main.container-fluid { max-width: 64rem; }
  main .highlight > pre {
    font-size: clamp(1rem, 1.5vw, 1.4rem);
    line-height: 1.3;
    background-image: linear-gradient(var(--pre-bg-1) 50%, var(--pre-bg-2) 50%);
    background-size: auto 2.6em;
  }
  .intro-header { margin-bottom: 0; }
  .intro-header .page-heading h1 { font-size: clamp(1.6rem, 3vw, 2.4rem); }
}
@media print {
  @page { size: A4; margin: 12mm; }
  nav, footer, button, .unit4-download { display: none !important; }
  body { display: block; min-width: 0 !important; min-height: 0; }
  body, .intro-header {
    margin: 0 !important;
    background: white !important;
  }
  .intro-header .page-heading h1 { font-size: 16pt; color: black; }
  main h2 { font-size: 12pt; color: black; break-after: avoid; }
  main .highlighter-rouge { break-inside: avoid; }
  main .highlight > pre {
    background: none;
    border: 0;
    padding: 0;
    font: 11pt/1.22 Consolas, monospace;
  }
  main pre.highlight code, main pre.highlight code span { color: #121921 !important; }
  main pre.highlight code .k, main pre.highlight code .kt { color: #133e89 !important; }
  main pre.highlight code .c1 { color: #19552d !important; }
}
</style>

<div class="unit4-download text-center">
  <a href="{{ '/mivney/8summary/unit4-examples.pdf' | relative_url }}" download>
    <i class="fas fa-download" aria-hidden="true"></i>
    הורדת דף העזר להדפסה (PDF, עמוד אחד)
  </a>
</div>

## שרשרת מכוניות — עדכון מחיר והוספת חוליה

```csharp
public static Node<Car> UpdateCars(Node<Car> ls)
{
  Car car = new Car("Yaris", 85000);
  if (ls == null)
    return new Node<Car>(car);

  double price = ls.GetValue().GetPrice();
  if (price > 0)
    ls.GetValue().SetPrice(price * 0.9);  // Change the car's price
  else
    ls.SetValue(new Car("Polo", 70000)); // Replace the car

  ls.SetNext(new Node<Car>(car, ls.GetNext())); // Insert after ls

  Node<Car> p = ls;
  while (p.HasNext())
    p = p.GetNext();
  Console.WriteLine(p.ToString()); // Last car
  return ls;
}
```

## תור ציונים — תוספת נקודות ושמירה על הסדר

```csharp
public static void AddBonus(Queue<Grade> q)
{
  Queue<Grade> temp = new Queue<Grade>();
  while (!q.IsEmpty())
  {
    int score = q.Head().GetScore();
    q.Head().SetScore(Math.Min(score + 5, 100));
    temp.Insert(q.Remove());
  }

  while (!temp.IsEmpty())
    q.Insert(temp.Remove());
  Console.WriteLine(q.ToString());
}
```

## עץ בינארי — השלמת ילדים וסכום בשורש

```csharp
public static void UpdateRoot(BinNode<int> t)
{
  if (t == null)
    return;

  if (!t.HasLeft())
    t.SetLeft(new BinNode<int>(3));
  if (!t.HasRight())
    t.SetRight(new BinNode<int>(null, 5, new BinNode<int>(7)));

  int left = t.GetLeft().GetValue();
  int right = t.GetRight().GetValue();
  t.SetValue(left + right);
  Console.WriteLine(t.ToString()); // Root value
}
```
