---
layout: page
title: "9 · Правила игры и возврат к счётчику"
subtitle: "Стек навигации · открываем экран и возвращаемся тремя способами"
permalink: /android/basics/ru/09-navigation/
translation_of: /android/basics/09-navigation/
menu_set: android
lang: ru
direction: ltr
lesson: 9
full-width: true
tags: [Android, Java, 11 класс, Fragments, Navigation, Back]
---

{% include android/basics-nav.md opening=true %}

Убедитесь, что счётчик находится в `FirstFragment`. Набрав 2 очка, хотим открыть правила и вернуться к той же игре. Стоит ли при возврате создавать новый счётчик?

## Что осталось в стеке?

Представьте стопку карточек, у которой видна только верхняя карточка. Сначала в стопке один счётчик. `navigate` кладёт новый экран сверху. `popBackStack` снимает верхнюю карточку и открывает предыдущую. В таблице экраны перечислены от самого раннего к последнему.

| Действие | Что в стеке? | Что видно? |
|:---|:---|:---|
| Дважды прибавляем очко | Счётчик | 2 |
| Открываем правила | Счётчик, правила | איך משחקים («Как играть») |
| Закрываем правила | Счётчик | Сделайте прогноз до запуска |

{% if site.lesson_player.published contains "mivney/navigation" %}
В ролике следите отдельно за `FirstFragment` и за его представлением. Что из них создаётся заново при возврате из правил? Для русской озвучки выберите **Русский** в меню **Язык**.

{% include lesson-player.html id="mivney/navigation" lang=page.lang cinematic=true %}
{% endif %}

## 1. Создаём экран правил

В `strings.xml` добавьте строки на иврите, как в примере ниже. Заголовок означает «Как играть», а надпись на кнопке — «Вернуться к счётчику». В правилах сказано, что одна кнопка прибавляет очко, а другая вычитает.

```diff
     <string name="score_add">הוספת נקודה</string>
     <string name="score_subtract">הפחתת נקודה</string>
+    <string name="rules_title">איך משחקים</string>
+    <string name="rules_text">לחצו על הוספת נקודה כדי להעלות את הניקוד ועל הפחתת נקודה כדי להוריד אותו.</string>
+    <string name="return_to_score">חזרה למונה</string>
 </resources>
```

Создайте `fragment_second.xml` в **app > res > layout**. Найдите в разметке элемент, который позволит вернуться к счётчику.

```xml
<?xml version="1.0" encoding="utf-8"?>
<LinearLayout xmlns:android="http://schemas.android.com/apk/res/android"
    android:layout_width="match_parent"
    android:layout_height="match_parent"
    android:orientation="vertical"
    android:padding="16dp">

    <TextView
        android:layout_width="match_parent"
        android:layout_height="wrap_content"
        android:text="@string/rules_text" />

    <Button
        android:id="@+id/button_back"
        android:layout_width="wrap_content"
        android:layout_height="wrap_content"
        android:layout_marginTop="16dp"
        android:text="@string/return_to_score" />

</LinearLayout>
```

Соберите проект для создания `FragmentSecondBinding`. Теперь создайте `SecondFragment.java` рядом с `FirstFragment.java` в пакете проекта. Какой метод вызовется при нажатии `button_back`?

```java
package com.example.scorecounterlab;

import android.os.Bundle;
import android.view.LayoutInflater;
import android.view.View;
import android.view.ViewGroup;

import androidx.annotation.NonNull;
import androidx.fragment.app.Fragment;
import androidx.navigation.fragment.NavHostFragment;

import com.example.scorecounterlab.databinding.FragmentSecondBinding;

public class SecondFragment extends Fragment {

    private FragmentSecondBinding binding;

    /** Creates the views for the instructions screen. */
    @Override
    public View onCreateView(@NonNull LayoutInflater inflater, ViewGroup container,
                             Bundle savedInstanceState) {
        binding = FragmentSecondBinding.inflate(inflater, container, false);
        return binding.getRoot();
    }

    /** Returns to the counter that is already on the navigation back stack. */
    @Override
    public void onViewCreated(@NonNull View view, Bundle savedInstanceState) {
        super.onViewCreated(view, savedInstanceState);
        binding.buttonBack.setOnClickListener(v ->
                NavHostFragment.findNavController(this).popBackStack());
    }

    /** Releases references to the views of the instructions screen. */
    @Override
    public void onDestroyView() {
        super.onDestroyView();
        binding = null;
    }
}
```

## 2. Связываем экраны

Разметка и класс готовы, но попасть на новый экран пока нельзя. Нужно указать, куда можно перейти и что вызовет переход.

В `nav_graph.xml` добавьте второй экран и действие для перехода к нему с первого. Идентификатор `action` понадобится в коде кнопки правил.

```diff
         android:id="@+id/firstFragment"
         android:name="com.example.scorecounterlab.FirstFragment"
-        android:label="@string/app_name" />
+        android:label="@string/app_name">
+        <action
+            android:id="@+id/action_first_to_second"
+            app:destination="@id/secondFragment" />
+    </fragment>
+
+    <fragment
+        android:id="@+id/secondFragment"
+        android:name="com.example.scorecounterlab.SecondFragment"
+        android:label="@string/rules_title" />
 </navigation>
```

В `fragment_first.xml` после кнопки вычитания добавьте кнопку **איך משחקים** («Как играть»). В `FirstFragment.java` подключите её через `navigate`.

```diff
             android:layout_height="wrap_content"
             android:text="@string/score_subtract" />
+
+        <Button
+            android:id="@+id/button_rules"
+            android:layout_width="wrap_content"
+            android:layout_height="wrap_content"
+            android:layout_marginTop="16dp"
+            android:text="@string/rules_title" />
     </LinearLayout>
 </androidx.core.widget.NestedScrollView>
```

```diff
 import androidx.annotation.NonNull;
 import androidx.fragment.app.Fragment;
+import androidx.navigation.fragment.NavHostFragment;

 import com.example.scorecounterlab.databinding.FragmentFirstBinding;
```

```diff
             showScore();
         });
+        binding.buttonRules.setOnClickListener(v ->
+                NavHostFragment.findNavController(this).navigate(R.id.action_first_to_second));
         showScore();
     }
```

## 3. Обрабатываем стрелку на панели

Системная кнопка **Back** возвращает назад по истории переходов. Стрелка **Up** на панели ведёт на уровень выше в иерархии приложения. В нашем коротком маршруте обе ведут из правил к счётчику. Для собственной кнопки **חזרה למונה** («Вернуться к счётчику») мы явно выбрали удаление верхнего экрана из стека.

В `MainActivity.java` добавьте `onSupportNavigateUp()`, чтобы стрелка **Up** обращалась к контроллеру навигации. Заголовок текущего экрана берётся из `label` в графе.

```diff
     }

+    /** Handles the app bar's Up arrow using the same navigation graph as Back. */
+    @Override
+    public boolean onSupportNavigateUp() {
+        return NavigationUI.navigateUp(getNavController(), appBarConfiguration)
+                || super.onSupportNavigateUp();
+    }
+
     /** Returns the controller from the NavHostFragment declared in activity_main.xml. */
     private NavController getNavController() {
```

{: .box-success}
Запустите приложение. Наберите 2 очка, откройте **איך משחקים** и проверьте смену заголовка. Вернитесь кнопкой на экране и убедитесь, что видите 2. Повторите проверку со стрелкой **Up**, затем с кнопкой **Back** Android. Прибавьте ещё одно очко. Должно появиться 3.

<details markdown="1">
<summary>Почему возвращаемся именно так?</summary>

Зачем на экране правил вызвали `popBackStack()`? Наш счётчик уже в стеке. Закрыв правила, мы возвращаемся к нему. Ещё один переход к счётчику через `navigate` создал бы новый экземпляр и добавил ещё одну запись в стек.

</details>

## Повторяем опыт из урока 6

Ещё раз откройте правила и вернитесь кнопкой. **Не поворачивая устройство**, сравните счёт с прежним. Теперь поверните устройство на экране счётчика. Доказывает ли возврат из правил, что счёт сохранится и при повторном создании Activity?

<details markdown="1"><summary>Как различить эти случаи?</summary>

Когда мы открываем правила, экземпляр фрагмента счётчика может остаться в стеке. При возврате фрагмент выводит значение своего поля `score` в новом представлении. Если поворот приводит к пересозданию Activity, создаётся и новый экземпляр `FirstFragment`. Код сохранения и восстановления `score` для нового экземпляра мы пока не писали. [Подробнее о стеке навигации](https://developer.android.com/guide/navigation/backstack).

</details>

{% include android/basics-nav.md %}
