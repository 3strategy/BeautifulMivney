---
layout: page
title: "10 · Меню, справка и самостоятельная демонстрация"
subtitle: "Завершаем оба экрана и передаём приложение одноклассникам для проверки"
permalink: /android/basics/ru/10-menu-and-help/
translation_of: /android/basics/10-menu-and-help/
menu_set: android
lang: ru
direction: ltr
lesson: 10
full-width: true
tags: [Android, Java, 11 класс, Menu, Snackbar, FAB]
---

{% include android/basics-nav.md opening=true %}

Откройте правила и вернитесь к счётчику. Проверьте, что счёт сохранился. На обоих экранах нужны краткая справка и сведения о приложении. Где написать код один раз, чтобы он работал на обоих экранах?

## Два действия и два способа их вызвать

Как в шаблоне **Basic Views Activity**, панель инструментов может предлагать действие в меню, а Activity — показывать плавающую кнопку поверх текущего экрана. Пункт **אודות** («О приложении») выведет короткое сообщение, а кнопка напомнит, как пользоваться счётчиком.

Предложите, какое действие оставить на виду, а какое поместить в меню. Для меню нужно описать пункты, вывести их и обработать выбор. Найдите все три части в [конспекте Зеэва о меню]({{ '/android/zeev/meetings/' | relative_url }}#id-meeting-12-menu-course).

## 1. Названия действий и сообщения

В `strings.xml` добавьте надписи и сообщения на иврите, как в примере ниже. «Краткая справка» поясняет, что плюс прибавляет очко, а минус вычитает. В разделе «О приложении» написано «Счётчик очков — упражнение по Android для 11 класса». Создайте каталог ресурсов типа **menu**, а в нём — файл `menu_main.xml`. Значение `never` помещает пункт в меню с тремя точками.

```diff
     <string name="rules_text">לחצו על הוספת נקודה כדי להעלות את הניקוד ועל הפחתת נקודה כדי להוריד אותו.</string>
     <string name="return_to_score">חזרה למונה</string>
+    <string name="help_button">עזרה קצרה</string>
+    <string name="help_message">פלוס מוסיף נקודה ומינוס מפחית נקודה.</string>
+    <string name="menu_about">אודות</string>
+    <string name="about_message">מונה נקודות — תרגיל Android לכיתה י״א</string>
 </resources>
```

```xml
<?xml version="1.0" encoding="utf-8"?>
<menu xmlns:android="http://schemas.android.com/apk/res/android"
    xmlns:app="http://schemas.android.com/apk/res-auto">
    <item
        android:id="@+id/action_about"
        android:title="@string/menu_about"
        app:showAsAction="never" />
</menu>
```

## 2. Добавляем общую кнопку для двух экранов

В `activity_main.xml` после контейнера навигации добавьте `FloatingActionButton`. Свойство `contentDescription` задаёт название кнопки для программ экранного доступа. Сохраните и соберите проект. Убедитесь, что в `MainActivity` доступно `binding.fab`.

```diff
         app:navGraph="@navigation/nav_graph" />

+    <com.google.android.material.floatingactionbutton.FloatingActionButton
+        android:id="@+id/fab"
+        android:layout_width="wrap_content"
+        android:layout_height="wrap_content"
+        android:layout_margin="16dp"
+        android:contentDescription="@string/help_button"
+        app:layout_constraintBottom_toBottomOf="parent"
+        app:layout_constraintEnd_toEndOf="parent"
+        app:srcCompat="@android:drawable/ic_menu_help" />
 </androidx.constraintlayout.widget.ConstraintLayout>
```

## 3. Подключаем действия в MainActivity

В `MainActivity.java` подключите меню и плавающую кнопку. Оба действия вызовут `showMessage` для показа короткого сообщения `Snackbar`. Вызов `setAnchorView` размещает сообщение над плавающей кнопкой, чтобы она осталась доступной.

`onCreateOptionsMenu` загружает описание меню. `onOptionsItemSelected` проверяет, какой пункт выбран. Для `action_about` возвращаем `true` в знак того, что выбор обработан. Остальные варианты передаём родительскому классу.

```diff
 import android.os.Bundle;
+import android.view.Menu;
+import android.view.MenuItem;

 import androidx.activity.EdgeToEdge;
```

```diff
 import com.example.scorecounterlab.databinding.ActivityMainBinding;
+import com.google.android.material.snackbar.Snackbar;

 public class MainActivity extends AppCompatActivity {

```

```diff
         appBarConfiguration = new AppBarConfiguration.Builder(navController.getGraph()).build();
         NavigationUI.setupActionBarWithNavController(this, navController, appBarConfiguration);
+
+        binding.fab.setOnClickListener(view -> showMessage(R.string.help_message));
+    }
+
+    /** Adds the About item to the toolbar's overflow menu. */
+    @Override
+    public boolean onCreateOptionsMenu(Menu menu) {
+        getMenuInflater().inflate(R.menu.menu_main, menu);
+        return true;
+    }
+
+    /** Shows the app's About message when its menu item is selected. */
+    @Override
+    public boolean onOptionsItemSelected(MenuItem item) {
+        if (item.getItemId() == R.id.action_about) {
+            showMessage(R.string.about_message);
+            return true;
+        }
+        return super.onOptionsItemSelected(item);
+    }
+
+    /** Shows a short message above the floating action button. */
+    private void showMessage(int message) {
+        Snackbar.make(binding.getRoot(), message, Snackbar.LENGTH_LONG)
+                .setAnchorView(binding.fab).show();
     }

```

{: .box-success}
**Проверка при запуске.** Нажмите плавающую кнопку и проверьте появление справки. Откройте меню с тремя точками и выберите **אודות** («О приложении»). Проверьте оба действия и на экране правил.

Подробнее о [View Binding](https://developer.android.com/topic/libraries/view-binding) и [связи панели инструментов с графом навигации](https://developer.android.com/guide/navigation/integrations/ui) в документации Android.

<div class="two-columns" style="max-width: 35rem; margin: 1rem auto; text-align: center;">
  <figure class="column">
    <figcaption>Справка на экране счётчика</figcaption>
    <img src="{{ '/assets/img/android-basics/counter-help.png' | relative_url }}" alt="При нажатии на вопросительный знак над кнопкой появляется подсказка" loading="lazy" style="width: min(100%, 15rem);">
  </figure>
  <figure class="column">
    <figcaption>Сведения о приложении на экране правил</figcaption>
    <img src="{{ '/assets/img/android-basics/counter-about.png' | relative_url }}" alt="Пункт меню «О приложении» выводит название упражнения на экране правил" loading="lazy" style="width: min(100%, 15rem);">
  </figure>
</div>

## Итоговое задание в парах · передаём приложение другой команде

Передайте устройство другой паре, не подсказывая, где искать действия. Попросите выполнить проверку. Обратите внимание, где ребята ищут справку.

| Задание для проверяющих | Ожидаемый результат |
|:---|:---|
| Начните с 0 и дважды вычтите очко | На экране −2. |
| Откройте правила, вызовите справку, затем сведения о приложении | Заголовок **איך משחקים** («Как играть») остаётся на месте. Каждое действие выводит своё сообщение. |
| Вернитесь стрелкой на панели и прибавьте очко | После возврата видно −2, после прибавления −1. |

**Самостоятельное изменение.** Дополните справку объяснением, как вернуться из правил. Измените только значение `help_message` в `strings.xml`. Покажите результат на обоих экранах, сохранив прежнее сообщение **אודות**. Почему хватило одной правки?

<details markdown="1"><summary>Обсуждение после демонстрации</summary>

Панель и плавающая кнопка принадлежат `MainActivity`. Фрагменты сменяют друг друга внутри контейнера. Поэтому один слушатель обращается к одной строке на обоих экранах. Кнопки изменения счёта нужны только `FirstFragment`. Покажите другой паре, где определён каждый элемент.

</details>

## Что создадим дальше?

Для практики переходов между Activity откройте [карту TicTacMenu]({{ '/android/projectSteps/' | relative_url }}). Чтобы создать игру с рисованием и обработкой касаний, начните с [карты CollectCircles]({{ '/android/CollectCircles/' | relative_url }}). Это отдельные проекты. Сохраните счётчик для сравнения.

{% include android/basics-nav.md %}
