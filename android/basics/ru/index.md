---
layout: page
title: "Android в 11 классе"
subtitle: "Десять уроков от счётчика очков до приложения с двумя экранами"
permalink: /android/basics/ru/
translation_of: /android/basics/
menu_set: android
lang: ru
direction: ltr
tags: [Android, Java, XML, 11 класс, для начинающих]
full-width: true
---

В матче двух команд мы набрали 3 очка. Откроем правила и вернёмся. Увидим ли мы по-прежнему 3? А если повернуть телефон? Чтобы разобраться, сделаем счётчик и проследим, что происходит со счётом от нажатия кнопки до повторного появления экрана.

{: .box-note}
**Десять уроков, два проекта.** Выбирайте **New Project** всего два раза. На уроке 1 создайте `ScoreCounter` по шаблону **Basic Views Activity** и сохраните его для сравнения. На уроке 2 в отдельной папке создайте `ScoreCounterLab` по шаблону **Empty Views Activity**. **На уроках 3–10 каждый раз открывайте тот же проект `ScoreCounterLab`** и продолжайте с места, где остановились. В обоих проектах используем Java и XML.

| Урок | Что открываем? | Вопрос | Что покажем в конце урока |
|:---|:---|:---|:---|
{% for item in site.data.android_basics_ru %}| [{{ forloop.index }} · {{ item.title }}]({{ item.url | relative_url }}) | {% if item.template %}**Новый проект**{% else %}Продолжаем{% endif %} · `{{ item.project }}` | {{ item.question }} | {{ item.task }} |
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

## Почему именно в таком порядке?

- **1–3 · От кнопки к коду.** Первый шаблон позволяет быстро получить работающую кнопку. Во второй раз мы уже знаем, чего хотим добиться, и легко заметим, что за нас сделал шаблон.
- **4–6 · Меняем по одному условию.** Выясним, от чего зависит положение кнопок, кто обновляет текст и как долго хранится число. В конце каждого опыта возвращаем счётчик в рабочее состояние из урока 2.
- **7–10 · Кто за что отвечает?** Когда появятся правила игры, нам понадобится постоянная рамка со сменным содержимым. После каждого шага проверяем и прежние функции.

<details markdown="1"><summary>Как распределить время на занятиях?</summary>

Одну тему можно растянуть на несколько занятий. На уроке 1 удобно остановиться, когда появится 0, а на уроке 8 — когда будут готовы разметка и класс, ещё до замены содержимого Activity. На уроках 3–6 работайте в парах. Один делает прогноз и объясняет его, другой запускает приложение и проверяет. Затем поменяйтесь ролями.

Перед следующим уроком покажите результат на эмуляторе, найдите строку, которая к нему привела, и предложите небольшое изменение для проверки своего объяснения. Так вы научитесь отвечать за свой код, о чём говорил Зеэв на [вводной встрече]({{ '/android/zeev/meetings/' | relative_url }}#id-meeting-1-opening).

</details>

[Все курсы Android]({{ '/android/' | relative_url }}) · [Поиск по темам]({{ '/android/topics-index' | relative_url }})
