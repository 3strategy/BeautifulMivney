---
layout: page
title: "2 · Счётчик с View Binding"
subtitle: "Сами связываем экран Empty Views Activity с кодом"
permalink: /android/basics/ru/02-from-empty-to-basic-views/
translation_of: /android/basics/02-from-empty-to-basic-views/
menu_set: android
lang: ru
direction: ltr
lesson: 2
full-width: true
tags: [Android, Java, 11 класс, XML, View Binding, для начинающих]
---

{% include android/basics-nav.md opening=true %}

{: .box-success}
На первом уроке шаблон подготовил два экрана и View Binding. В `ScoreCounterLab` вы сами включите View Binding и подключите кнопки к `MainActivity`. К концу шага 3 вы сможете запустить счётчик и объяснить, как нажатие меняет число на экране.

## Что дал нам шаблон?

| Вопрос | `ScoreCounter` из урока 1 | Новый `ScoreCounterLab` |
|:---|:---|:---|
| Кто выводит счёт? | `FirstFragment` внутри Activity | Сама `MainActivity` |
| Где кнопки? | `fragment_first.xml` | `activity_main.xml` |
| Как получить к ним доступ? | Через binding из шаблона | Включим View Binding и создадим объект сами |

{: .box-note}
На уроке 9 добавим кнопку **איך משחקים** («Как играть»), открывающую правила. Пока хватит одного экрана, чтобы проследить путь от нажатия до изменения счёта.

## Включаем View Binding и запускаем счётчик
{: #view-binding}

### 1. Начинаем с Empty Views Activity

На компьютере в классе выберите **New Project**, затем **Empty Views Activity**. Назовите проект `ScoreCounterLab`, выберите **Java** и оставьте **Kotlin DSL** для настройки сборки. Используйте новую папку и другое имя пакета, чтобы оба приложения можно было установить на одном устройстве. В примерах пакет называется `com.example.scorecounterlab`. Если выбрали другое имя, подставляйте его в `package`, в импорт binding и в имена классов в графе навигации. Запустите проект и убедитесь, что видите **Hello World!**.

### 2. Связываем разметку с кодом

В **Gradle Scripts > build.gradle.kts (Module :app)** найдите блок `android`. Сохраните свои версии и настройки. Многоточие обозначает существующий код, который нужно оставить. После Sync соберите проект и убедитесь, что класс `ActivityMainBinding` создан, прежде чем обращаться к нему в Java.

{% include android/view-binding-ru.md namespace="com.example.scorecounterlab" compile_sdk=37 %}

Класс `ActivityMainBinding` создаётся для `activity_main.xml`. Метод `binding.getRoot()` возвращает корневой элемент разметки, а `setContentView(...)` выводит разметку на экран. Снова запустите приложение. Если `ActivityMainBinding` всё ещё выделен красным, проверьте, что выполнили **Sync**, собрали проект и импортировали класс из `databinding` своего пакета.

{: .box-success}
Вы должны увидеть прежнее **Hello World!**. Так мы проверили связь с разметкой ещё до добавления счётчика.

### 3. Возвращаем счётчик на экран

В **app > res > values > strings.xml** добавьте строки «Добавить очко» и «Вычесть очко». Замените значение `app_name` на «Счётчик очков». Используйте иврит, как в примере. Заголовок пригодится для панели инструментов.

```diff
 <resources>
-    <string name="app_name">ScoreCounterLab</string>
+    <string name="app_name">מונה נקודות</string>
+    <string name="score_add">הוספת נקודה</string>
+    <string name="score_subtract">הפחתת נקודה</string>
 </resources>
```

В **app > res > layout > activity_main.xml** замените `TextView` с Hello World на `LinearLayout` со счётчиком. Внешний `ConstraintLayout` с идентификатором `main` остаётся корнем разметки. Внутренний `LinearLayout` размещает число и кнопки сверху вниз, как на первом уроке. Ширина `0dp` вместе с привязками `start` и `end` растягивает внутренний контейнер между краями.

```diff
     tools:context=".MainActivity">

-    <TextView
-        android:layout_width="wrap_content"
+    <LinearLayout
+        android:layout_width="0dp"
         android:layout_height="wrap_content"
-        android:text="Hello World!"
-        app:layout_constraintBottom_toBottomOf="parent"
+        android:gravity="center_horizontal"
+        android:orientation="vertical"
+        android:padding="16dp"
         app:layout_constraintEnd_toEndOf="parent"
         app:layout_constraintStart_toStartOf="parent"
-        app:layout_constraintTop_toTopOf="parent" />
+        app:layout_constraintTop_toTopOf="parent">
+
+        <TextView
+            android:id="@+id/textview_score"
+            android:layout_width="wrap_content"
+            android:layout_height="wrap_content"
+            android:textSize="32sp"
+            tools:text="0" />
+
+        <Button
+            android:id="@+id/button_plus"
+            android:layout_width="wrap_content"
+            android:layout_height="wrap_content"
+            android:text="@string/score_add" />
+
+        <Button
+            android:id="@+id/button_minus"
+            android:layout_width="wrap_content"
+            android:layout_height="wrap_content"
+            android:text="@string/score_subtract" />
+    </LinearLayout>

 </androidx.constraintlayout.widget.ConstraintLayout>
```

Сохраните изменения и соберите проект. Новые идентификаторы появятся в классе binding.

В **app > kotlin+java > com.example.scorecounterlab > MainActivity** добавьте поле для счёта, два слушателя и `showScore()`. Здесь слушатели регистрируются в `onCreate`, когда Activity уже получила разметку. Идентификатор `button_plus` в коде выглядит как `binding.buttonPlus`.

```diff

     private ActivityMainBinding binding;
+    private int score = 0;

     @Override
```

```diff
             return insets;
         });
+
+        binding.buttonPlus.setOnClickListener(v -> {
+            score++;
+            showScore();
+        });
+        binding.buttonMinus.setOnClickListener(v -> {
+            score--;
+            showScore();
+        });
+        showScore();
+    }
+
+    /** Displays the current score in the score label. */
+    private void showScore() {
+        binding.textviewScore.setText(String.valueOf(score));
     }
 }
```

{: .box-success}
Запустите приложение заново. Дважды прибавьте очко и один раз вычтите. Проверьте последовательность 0 → 1 → 2 → 1.

Найдите `button_plus` в разметке, `binding.buttonPlus` в Java и вызов `showScore()`. На первом уроке слушатель был в `FirstFragment`. Здесь тот же счётчик выводит сама `MainActivity` — класс, который Android запускает при открытии приложения.

## Что дальше?

**На урок 3 переходим со счётчиком в `MainActivity`.** Оставьте проект открытым. Если у вас сохранились закладки на дополнения к уроку 2, вот где их найти.

[7 · Панель инструментов]({{ '/android/basics/ru/07-toolbar/' | relative_url }}) и [8 · Перенос счётчика во фрагмент]({{ '/android/basics/ru/08-first-fragment/' | relative_url }})
{: #first-fragment}

[9 · Правила игры и возврат к счётчику]({{ '/android/basics/ru/09-navigation/' | relative_url }})
{: #navigation}

[10 · Меню и плавающая кнопка справки]({{ '/android/basics/ru/10-menu-and-help/' | relative_url }})
{: #toolbar-actions}

{% include android/basics-nav.md %}
