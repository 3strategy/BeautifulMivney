---
layout: page
title: "8 · Переносим счётчик во фрагмент"
subtitle: "Оставляем панель в Activity, переносим кнопки и счёт в отдельный Fragment"
permalink: /android/basics/ru/08-first-fragment/
translation_of: /android/basics/08-first-fragment/
menu_set: android
lang: ru
direction: ltr
lesson: 8
full-width: true
tags: [Android, Java, 11 класс, Fragments, View Binding, Navigation]
---

{% include android/basics-nav.md opening=true %}

Убедитесь, что счётчик работает под панелью. На уроке 1 шаблон создал для нас `FirstFragment`. Теперь добавим собственный `FirstFragment` в `ScoreCounterLab`. Счётчик должен выглядеть и работать как прежде, а мы сможем менять содержимое экрана, сохраняя панель.

## Кто за что отвечает?

`Fragment` — часть интерфейса, которую размещают внутри Activity. У фрагмента есть свой класс. Он может создавать и освобождать элементы интерфейса, пока Activity продолжает работать.

В Activity остаются панель инструментов и место для сменного содержимого. Туда поместим `NavHostFragment`. Он показывает текущий пункт назначения из **графа навигации**. Пока в графе только один экран — `FirstFragment`.

```mermaid
flowchart LR
    A[MainActivity] --> T[Toolbar]
    A --> H[NavHostFragment]
    H --> F[FirstFragment]
```

На схеме панель и контейнер навигации находятся в разных ветвях. На следующем уроке будет меняться только экран внутри контейнера. См. [сравнение Activity и Fragment у Зеэва]({{ '/android/zeev/meetings/' | relative_url }}#id-meeting-6-bagrut-fragments).

## 1. Подключаем библиотеки навигации

В **Gradle Scripts > libs.versions.toml** укажите общую версию двух библиотек навигации. Как мы видели в [каталоге версий на уроке 3]({{ '/android/basics/ru/android-studio-intro/' | relative_url }}#version-catalog), каждый `version.ref` ссылается на имя из `[versions]`. Обе библиотеки будут ссылаться на `navigation`. При обновлении достаточно поменять одно число. Библиотека `navigation-fragment` предоставляет контейнер и переходы между фрагментами, а `navigation-ui` связывает граф с панелью инструментов.

Сохраните существующие версии. Добавьте `navigation` в конец `[versions]`, а обе записи библиотек — в конец `[libraries]`. Соседние строки могут различаться в разных шаблонах.

```diff
 constraintlayout = "2.2.2"

+navigation = "2.10.2"
+
 [libraries]
 junit = { group = "junit", name = "junit", version.ref = "junit" }
```

```diff
 constraintlayout = { group = "androidx.constraintlayout", name = "constraintlayout", version.ref = "constraintlayout" }

+navigation-fragment = { group = "androidx.navigation", name = "navigation-fragment", version.ref = "navigation" }
+navigation-ui = { group = "androidx.navigation", name = "navigation-ui", version.ref = "navigation" }
+
 [plugins]
 android-application = { id = "com.android.application", version.ref = "agp" }
```

В **Gradle Scripts > build.gradle.kts (Module :app)** добавьте обе зависимости и выполните **Sync**.

```diff
     implementation(libs.constraintlayout)
     implementation(libs.material)
+    implementation(libs.navigation.fragment)
+    implementation(libs.navigation.ui)
     testImplementation(libs.junit)
     androidTestImplementation(libs.espresso.core)
```

## 2. Готовим экран фрагмента

В **app > res > layout** создайте `fragment_first.xml`. Поместим `LinearLayout` счётчика внутрь `NestedScrollView`. Идентификаторы останутся прежними, поэтому обработчики нажатий подойдут и здесь.

```xml
<?xml version="1.0" encoding="utf-8"?>
<androidx.core.widget.NestedScrollView xmlns:android="http://schemas.android.com/apk/res/android"
    xmlns:tools="http://schemas.android.com/tools"
    android:layout_width="match_parent"
    android:layout_height="match_parent">

    <LinearLayout
        android:layout_width="match_parent"
        android:layout_height="wrap_content"
        android:gravity="center_horizontal"
        android:orientation="vertical"
        android:padding="16dp">

        <TextView
            android:id="@+id/textview_score"
            android:layout_width="wrap_content"
            android:layout_height="wrap_content"
            android:textSize="32sp"
            tools:text="0" />

        <Button
            android:id="@+id/button_plus"
            android:layout_width="wrap_content"
            android:layout_height="wrap_content"
            android:text="@string/score_add" />

        <Button
            android:id="@+id/button_minus"
            android:layout_width="wrap_content"
            android:layout_height="wrap_content"
            android:text="@string/score_subtract" />
    </LinearLayout>
</androidx.core.widget.NestedScrollView>
```

Соберите проект. Перед импортом убедитесь, что создан класс `FragmentFirstBinding`. Пока старый счётчик в `activity_main.xml` продолжает работать.

В **app > kotlin+java > com.example.scorecounterlab** создайте класс Java `FirstFragment`. Фрагмент создаёт представление в `onCreateView`, подключает готовые элементы в `onViewCreated` и освобождает ссылки на них в `onDestroyView`. Обратите внимание, как имя класса binding образовано от `fragment_first.xml`.

```java
package com.example.scorecounterlab;

import android.os.Bundle;
import android.view.LayoutInflater;
import android.view.View;
import android.view.ViewGroup;

import androidx.annotation.NonNull;
import androidx.fragment.app.Fragment;

import com.example.scorecounterlab.databinding.FragmentFirstBinding;

public class FirstFragment extends Fragment {

    private FragmentFirstBinding binding;
    private int score = 0;

    /** Creates the views for this instance of the counter screen. */
    @Override
    public View onCreateView(@NonNull LayoutInflater inflater, ViewGroup container,
                             Bundle savedInstanceState) {
        binding = FragmentFirstBinding.inflate(inflater, container, false);
        return binding.getRoot();
    }

    /** Connects the buttons and displays the current score after the views are ready. */
    @Override
    public void onViewCreated(@NonNull View view, Bundle savedInstanceState) {
        super.onViewCreated(view, savedInstanceState);
        binding.buttonPlus.setOnClickListener(v -> {
            score++;
            showScore();
        });
        binding.buttonMinus.setOnClickListener(v -> {
            score--;
            showScore();
        });
        showScore();
    }

    /** Displays the current score in the score label. */
    private void showScore() {
        binding.textviewScore.setText(String.valueOf(score));
    }

    /** Releases references to the old views when the screen's view is destroyed. */
    @Override
    public void onDestroyView() {
        super.onDestroyView();
        binding = null;
    }
}
```

{: .box-warning}
`score` хранит счёт, а `binding` ссылается на элементы текущего представления. Обнуляя binding, мы освобождаем ссылки на старые элементы. В новом представлении можно снова показать текущее значение `score`.

**Здесь можно закончить короткое занятие.** Соберите и запустите проект. Пока виден счётчик из Activity. Для проверки поставьте точку останова в `onViewCreated` класса `FirstFragment` и запустите Debug. Точка останова пока не сработает, потому что приложение ещё не показывает этот фрагмент.

## 3. Выбираем начальный экран

В **app > res** создайте каталог ресурсов типа **navigation**, а в нём файл `nav_graph.xml`. Свойство `startDestination` определяет начальный экран, `android:name` указывает его класс, а `android:label` задаёт заголовок для панели.

```xml
<?xml version="1.0" encoding="utf-8"?>
<navigation xmlns:android="http://schemas.android.com/apk/res/android"
    xmlns:app="http://schemas.android.com/apk/res-auto"
    android:id="@+id/nav_graph"
    app:startDestination="@id/firstFragment">

    <fragment
        android:id="@+id/firstFragment"
        android:name="com.example.scorecounterlab.FirstFragment"
        android:label="@string/app_name" />
</navigation>
```

## 4. Подключаем контейнер навигации и убираем старый код

{: .box-warning}
Сначала внесите обе следующие правки — в разметку и в `MainActivity.java`. Только потом собирайте проект. Как только кнопки перейдут в разметку фрагмента, они исчезнут из `ActivityMainBinding`, а старый код Activity всё ещё будет к ним обращаться.

В `activity_main.xml` замените весь внутренний `LinearLayout` счётчика после панели следующим контейнером. Теперь за вывод счётчика будет отвечать `FirstFragment`.

```xml
    <androidx.fragment.app.FragmentContainerView
        android:id="@+id/nav_host"
        android:name="androidx.navigation.fragment.NavHostFragment"
        android:layout_width="0dp"
        android:layout_height="0dp"
        app:defaultNavHost="true"
        app:layout_constraintBottom_toBottomOf="parent"
        app:layout_constraintEnd_toEndOf="parent"
        app:layout_constraintStart_toStartOf="parent"
        app:layout_constraintTop_toBottomOf="@id/toolbar"
        app:navGraph="@navigation/nav_graph" />
```

В `MainActivity.java` удалите код подсчёта и обработки нажатий, который уже есть в `FirstFragment`. Свяжите `NavController` с панелью инструментов. Метод `getNavController()` получает контроллер навигации из контейнера, заданного в XML.

```diff
 import androidx.core.view.ViewCompat;
 import androidx.core.view.WindowInsetsCompat;
+import androidx.navigation.NavController;
+import androidx.navigation.fragment.NavHostFragment;
+import androidx.navigation.ui.AppBarConfiguration;
+import androidx.navigation.ui.NavigationUI;

 import com.example.scorecounterlab.databinding.ActivityMainBinding;
```

```diff

     private ActivityMainBinding binding;
-    private int score = 0;
+    private AppBarConfiguration appBarConfiguration;

     @Override
```

```diff
         });

-        binding.buttonPlus.setOnClickListener(v -> {
-            score++;
-            showScore();
-        });
-        binding.buttonMinus.setOnClickListener(v -> {
-            score--;
-            showScore();
-        });
-        showScore();
+        NavController navController = getNavController();
+        appBarConfiguration = new AppBarConfiguration.Builder(navController.getGraph()).build();
+        NavigationUI.setupActionBarWithNavController(this, navController, appBarConfiguration);
     }

-    /** Displays the current score in the score label. */
-    private void showScore() {
-        binding.textviewScore.setText(String.valueOf(score));
+    /** Returns the controller from the NavHostFragment declared in activity_main.xml. */
+    private NavController getNavController() {
+        NavHostFragment host = (NavHostFragment) getSupportFragmentManager()
+                .findFragmentById(R.id.nav_host);
+        return host.getNavController();
     }
 }
```

{: .box-error}
Если после добавления контейнера приложение не открывается, найдите в **Logcat** первую ошибку, относящуюся к проекту. Проверьте, что полное имя `FirstFragment` в графе совпадает с именем пакета из строки `package` и именем созданного класса.

{: .box-success}
Запустите снова. Панель и счётчик должны работать как при предыдущей проверке. Теперь счёт и обе кнопки принадлежат `FirstFragment`. Запустите Debug с той же точкой останова. Убедитесь, что попали в `onViewCreated`, нажмите **Resume** и снимите точку.

## Проверьте себя

Одноклассник предлагает удалить `binding = null`, ведь «мы же ещё вернёмся к счётчику». Что хотим оставить в памяти? Ссылки на какие объекты стоит освободить?

<details markdown="1"><summary>Проверьте объяснение</summary>

Пока жив экземпляр фрагмента, число может храниться в его поле `score`. При уничтожении старого дерева элементов освобождаем его binding. Для нового представления создадим новый binding и снова покажем счёт. Найдите три метода, которые это делают.

[Жизненный цикл представления в документации Android](https://developer.android.com/guide/fragments/lifecycle)

</details>

{% include android/basics-nav.md %}
