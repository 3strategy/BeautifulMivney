---
layout: page
title: "7 · Панель инструментов и ограничения"
subtitle: "Добавляем постоянный заголовок и учимся избегать наложения элементов"
permalink: /android/basics/ru/07-toolbar/
translation_of: /android/basics/07-toolbar/
menu_set: android
lang: ru
direction: ltr
lesson: 7
full-width: true
tags: [Android, Java, 11 класс, XML, Toolbar, ConstraintLayout]
---

{% include android/basics-nav.md opening=true %}

После опытов у нас остался счётчик из урока 2. Продолжаем в тех же файлах. Хотим, чтобы заголовок оставался наверху и после добавления экрана правил. Откройте `activity_main.xml`. Найдите верхний край счётчика. Кто освободит место для панели?

## Предскажите, где элементы наложатся друг на друга

В вертикальном `LinearLayout` достаточно вставить элемент перед счётчиком. Здесь общий родитель — `ConstraintLayout`. Если привязать и панель, и счётчик к его верхнему краю, они начнутся на одной высоте. Нарисуйте два прямоугольника и отметьте, какие края нужно связать.

## 1. Добавляем панель над счётчиком

В `activity_main.xml` добавьте `MaterialToolbar` над счётчиком. `?attr/actionBarSize` задаёт высоту из темы оформления. Привяжите верх `LinearLayout` к низу панели. Тогда каждому элементу хватит места.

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

Посмотрите на результат в **Split**. Теперь измените только привязку `LinearLayout`. Верх панели остаётся привязанным к родителю.

{% code_diff %}
         app:layout_constraintEnd_toEndOf="parent"
         app:layout_constraintStart_toStartOf="parent"
-        app:layout_constraintTop_toTopOf="parent">
+        app:layout_constraintTop_toBottomOf="@id/toolbar">

         <TextView
{% endcode_diff %}

## 2. Откуда берётся заголовок?

Сохраните разметку и соберите проект. Найдите новое поле `toolbar` в подсказках `binding`. В **app > manifests > AndroidManifest.xml** найдите `android:label` приложения. Проследите ссылку `@string/app_name` до значения, заданного на уроке 2.

В `MainActivity` подключите панель вызовом `setSupportActionBar` после `setContentView`. В шаблоне используется тема `NoActionBar`, поэтому наверху появится именно наша панель.

```diff
         binding = ActivityMainBinding.inflate(getLayoutInflater());
         setContentView(binding.getRoot());
+        setSupportActionBar(binding.toolbar);
         ViewCompat.setOnApplyWindowInsetsListener(binding.main, (v, insets) -> {
             Insets systemBars = insets.getInsets(WindowInsetsCompat.Type.systemBars());
```

{: .box-success}
**Проверка при запуске.** Убедитесь, что сверху виден заголовок **מונה נקודות** («Счётчик очков»), а под ним — число и кнопки.

{% include android/counter-comparison.html before="Только счётчик" after="Счётчик под заголовком" image="toolbar" alt="Заголовок над числом и двумя кнопками" %}

Дважды прибавьте очко и один раз вычтите. Убедитесь, что на экране отображается 1, а заголовок остался на месте. Почему не пришлось менять обработчики нажатий?

<details markdown="1"><summary>Заголовок закрывает число. С чего начать?</summary>

Проверьте оба элемента в `activity_main.xml`. Для панели нужен `layout_constraintTop_toTopOf` со значением `parent`. Для счётчика — `layout_constraintTop_toBottomOf` со значением `@id/toolbar`. Если ошибка только в тексте, проверьте `app_name`, оставив элементы на месте.

</details>

**К следующему уроку** покажите, что останется в Activity при открытии правил и какую часть экрана придётся заменить.

{% include android/basics-nav.md %}
