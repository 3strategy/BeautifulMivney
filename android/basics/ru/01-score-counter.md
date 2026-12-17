---
layout: page
title: "1 · Счётчик очков — первое приложение для Android"
subtitle: "Создаём экран мышью или в XML, обрабатываем нажатия и считаем очки на Java"
permalink: /android/basics/ru/01-score-counter/
translation_of: /android/basics/01-score-counter/
menu_set: android
lang: ru
direction: ltr
lesson: 1
full-width: true
tags: [Android, Java, 11 класс, XML, View Binding, для начинающих]
---

{% include android/basics-nav.md opening=true %}

{: .box-success}
К концу урока вы запустите свой счётчик в эмуляторе. Одна кнопка будет добавлять очко, другая — вычитать. Вы сможете показать, где в коде хранится число и какая строка обновляет его на экране.

## Кто кого ждёт?

В простой последовательной программе заранее видно, какая команда выполнится следующей. В приложении мы сначала создадим экран и зарегистрируем **слушатель** для каждой кнопки. Дальше порядок нажатий выбирает пользователь. При каждом нажатии Android вызывает соответствующий слушатель. Между нажатиями число хранится в переменной `score`.

Представьте двух учеников. Один ведёт счёт на листке, другой переписывает его на доску. Что видит класс, если первый уже исправил число, а второй ещё ничего не написал? В конце урока воспроизведём эту ситуацию в коде.

| Время | Что делаем | Как проверяем |
|:---|:---|:---|
| Первые 45 минут | Создаём проект в классе и выводим счёт | На первом экране виден 0, кнопка Next по-прежнему открывает второй экран |
| Ещё 45 минут | Подключаем кнопку прибавления и добавляем кнопку вычитания | Три прибавления и четыре вычитания дают −1 |
| Если есть ещё 45 минут | Добавляем сброс и исследуем обновление экрана | Можно вернуться к 0 и продолжить счёт следующим нажатием |

## Часть А. От шаблона к экрану со счётом
{: #part-a}

### 1. Создаём и запускаем проект

1. В Android Studio выберите **New Project**. Если уже открыт проект, выберите **File > New > New Project**.
2. В разделе **Phone and large screens** (в некоторых версиях **Phone and Tablet**) выберите **Basic Views Activity** и нажмите **Next**.

   ![Шаблон Basic Views Activity в мастере создания проекта]({{ '/assets/img/android-basics/basic-views-activity.png' | relative_url }})

3. Назовите проект `ScoreCounter`. В поле **Language** выберите **Java**, в **Build configuration language** — **Kotlin DSL**. Нажмите **Finish**. Код приложения пишем на Java. Настройки сборки Gradle находятся в файлах `build.gradle.kts`.

   ![Окно создания проекта Basic Views Activity с выбранным языком Java]({{ '/assets/img/android-basics/basic-views-java.png' | relative_url }})

4. На верхней панели выберите подготовленный в классе эмулятор и нажмите **Run ▶**. Когда приложение откроется, нажмите **Next** и вернитесь кнопкой **Back**. Эту проверку повторим после изменений.

{: .box-error}
**Приложение из шаблона не запускается?** Проверьте эмулятор и имя открытого проекта. Если в окне **Build** есть красное сообщение, разберите первую ошибку с учителем. Начинайте править код, когда шаблон запустится.

### 2. Настраиваем первый экран
{: #layout-editor}

В режиме **Android** откройте **app > res > layout > fragment_first.xml**. Здесь описано содержимое первого экрана. Его поведение позже зададим в `FirstFragment.java`.

Внешний контейнер `NestedScrollView` позволяет прокручивать экран. Внутри него разместим вертикальный `LinearLayout`. Элементы идут сверху вниз в порядке, указанном в дереве компонентов. Сначала будет надпись со счётом, под ней — кнопка **Next**. Сохраним её идентификатор `button_first`, по которому код шаблона находит кнопку для перехода на второй экран.

**Выберите один способ.** Можно перетаскивать элементы и менять свойства в графическом редакторе или сразу редактировать XML. Затем переходите к общему шагу 3.

<details markdown="1">
<summary>Способ А. Перетаскиваем элементы в Layout Editor</summary>

**Откройте редактор.** Справа вверху выберите **Design**. В **Palette** находятся элементы для перетаскивания. В **Component Tree** видно, что лежит в каждом контейнере и в каком порядке. В **Attributes** меняют свойства выбранного элемента. Если панель свёрнута, нажмите её вкладку.

**Замените внутренний контейнер.** В **Component Tree** щёлкните правой кнопкой по `ConstraintLayout`, выберите **Convert view…**, отметьте **LinearLayout** и нажмите **Apply**. Все элементы, включая **Next**, останутся внутри. У `NestedScrollView` может быть только один непосредственный потомок, поэтому мы преобразуем уже имеющийся контейнер.

![Выбор Convert view в контекстном меню ConstraintLayout в дереве компонентов]({{ '/assets/img/android-basics/score-editor-convert-view.png' | relative_url }})

![Выбор LinearLayout и кнопка Apply в окне преобразования]({{ '/assets/img/android-basics/score-editor-choose-linear-layout.png' | relative_url }})

Выделите `LinearLayout`. В **Attributes** найдите `orientation` и выберите `vertical`. Оставьте `layout_width` равным `match_parent`, а для `layout_height` задайте `wrap_content`. Найдите и раскройте группу `gravity`, отметьте `center_horizontal` для центрирования элементов по горизонтали.

![Значение vertical для свойства orientation в панели Attributes]({{ '/assets/img/android-basics/score-editor-vertical-orientation.png' | relative_url }})

**Добавьте надпись для счёта.** В дереве выберите `textview_first` с демонстрационным текстом и нажмите **Delete**. Из **Palette > Common** перетащите **TextView** на строку `LinearLayout` в дереве. Если надпись оказалась после `button_first`, перетащите её строку на линию вставки над кнопкой.

Выделите новую надпись и задайте свойства по таблице. В поле `id` точно введите указанное имя, нажмите Enter и подтвердите **Refactor**, если появится запрос.

| Свойство в Attributes | Значение |
|:---|:---|
| `id` | `textview_score` |
| `layout_width` | `wrap_content` |
| `layout_height` | `wrap_content` |
| `textSize` | `32sp` |
| `text` | Удалите текст примера и нажмите Enter |

{: .box-warning}
Пока надпись пустая. На шаге 3 выведем в ней 0 из Java.

Чтобы добавить отступ перед **Next**, выберите `button_first`, найдите `layout_marginTop` и укажите `16dp`. При `wrap_content` ширина зависит от содержимого. Предскажите, что изменится, если задать `layout_width` значение `match_parent`. Проверьте и верните `wrap_content`.

**Измените заголовок.** Откройте **app > res > values > strings.xml**, нажмите **Open editor** для перехода в **Translations Editor**. В строке `first_fragment_label` дважды щёлкните ячейку **Default Value**, введите **מונה נקודות** («Счётчик очков») и нажмите Enter.

![Заголовок счётчика в столбце Default Value строки first_fragment_label]({{ '/assets/img/android-basics/score-editor-translations-editor.png' | relative_url }})

</details>

<details markdown="1">
<summary>Способ Б. Редактируем XML</summary>

Выберите **Split**, чтобы видеть XML и предварительный просмотр рядом.

Измените только внутренний контейнер по образцу. Строки с `+` добавьте, строки с `-` удалите. Сами знаки в код не переносите.

```diff
     tools:context=".FirstFragment">

-    <androidx.constraintlayout.widget.ConstraintLayout
+    <LinearLayout
         android:layout_width="match_parent"
-        android:layout_height="match_parent"
+        android:layout_height="wrap_content"
+        android:gravity="center_horizontal"
+        android:orientation="vertical"
         android:padding="16dp">
+
+        <TextView
+            android:id="@+id/textview_score"
+            android:layout_width="wrap_content"
+            android:layout_height="wrap_content"
+            android:textSize="32sp"
+            tools:text="0" />

         <Button
             android:id="@+id/button_first"
             android:layout_width="wrap_content"
             android:layout_height="wrap_content"
-            android:text="@string/next"
-            app:layout_constraintBottom_toTopOf="@id/textview_first"
-            app:layout_constraintEnd_toEndOf="parent"
-            app:layout_constraintStart_toStartOf="parent"
-            app:layout_constraintTop_toTopOf="parent" />
-
-        <TextView
-            android:id="@+id/textview_first"
-            android:layout_width="wrap_content"
-            android:layout_height="wrap_content"
             android:layout_marginTop="16dp"
-            android:text="@string/lorem_ipsum"
-            app:layout_constraintBottom_toBottomOf="parent"
-            app:layout_constraintEnd_toEndOf="parent"
-            app:layout_constraintStart_toStartOf="parent"
-            app:layout_constraintTop_toBottomOf="@id/button_first" />
-    </androidx.constraintlayout.widget.ConstraintLayout>
+            android:text="@string/next" />
+    </LinearLayout>
 </androidx.core.widget.NestedScrollView>
```

В режиме Split найдите `textview_score` и `button_first`. При `wrap_content` ширина определяется содержимым, а при `match_parent` элемент занимает всю доступную ширину контейнера. Предскажите, как изменится ширина **Next** после следующей правки. Проверьте в Split.

{% code_diff %}
         <Button
             android:id="@+id/button_first"
-            android:layout_width="wrap_content"
+            android:layout_width="match_parent"
             android:layout_height="wrap_content"
{% endcode_diff %}

Прежде чем продолжать, верните ширину `wrap_content`.

{: .box-warning}
`tools:text="0"` действует только в предварительном просмотре. Чтобы увидеть 0 в эмуляторе, выведем значение переменной из Java.

В **app > res > values > strings.xml** измените `first_fragment_label`. Это заголовок «Счётчик очков» на верхней панели первого экрана.

{% code_diff %}
     <!-- Strings used for fragments for navigation -->
-    <string name="first_fragment_label">First Fragment</string>
+    <string name="first_fragment_label">מונה נקודות</string>
     <string name="second_fragment_label">Second Fragment</string>
{% endcode_diff %}

</details>

### 3. Выводим начальное значение из Java
{: #initial-score}

Откройте **app > kotlin+java > пакет проекта > FirstFragment**. В шаблоне уже есть переменная `binding` для доступа к элементам разметки. Идентификатору `textview_score` в XML соответствует `binding.textviewScore` в Java. Как создаётся binding и что ещё готовит шаблон, разберём позже.

Под полем `binding` добавьте поле `score`. В нём будет храниться счёт между нажатиями.

```diff
 public class FirstFragment extends Fragment {

     private FragmentFirstBinding binding;
+    private int score = 0;

     @Override
```

Над `onDestroyView` добавьте отдельный метод `showScore()`.

```diff
         );
     }

+    /** Displays the current score in the fragment's text view. */
+    private void showScore() {
+        binding.textviewScore.setText(String.valueOf(score));
+    }
+
     @Override
     public void onDestroyView() {
```

`String.valueOf(score)` превращает число в текст. `setText` выводит его в `TextView`. Если передать целое число прямо в `setText(score)`, Android будет искать строковый ресурс с таким номером.

Внутри `onViewCreated` сразу после строки, начинающейся с `super`, вызовите `showScore()`. Элементы уже созданы, можно вывести начальное значение.

```diff
     public void onViewCreated(@NonNull View view, Bundle savedInstanceState) {
         super.onViewCreated(view, savedInstanceState);
+        showScore();

         binding.buttonFirst.setOnClickListener(v ->
```

{: .box-error}
**Android Studio подчёркивает `textviewScore` красным?** Проверьте, что в `fragment_first.xml` у надписи указан именно `textview_score`. В графическом редакторе смотрите поле `id` в **Attributes**. Сохраните разметку и проверьте ошибки XML в окне **Build**. После исправления снова запустите приложение.

{: .box-success}
**Проверка.** Нажмите **Run**. Наверху должен появиться заголовок **מונה נקודות**, ниже — 0 и **Next**. Перейдите на второй экран и вернитесь. Здесь можно сделать перерыв.

## Часть Б. Кнопки для изменения счёта
{: #part-b}

### 4. Подключаем кнопку прибавления

<details markdown="1">
<summary>Способ А. Перетаскиваем кнопку прибавления</summary>

1. В режиме **Design** перетащите **Button** из **Palette > Common** на **линию вставки** между `textview_score` и `button_first` в **Component Tree**. Проверьте, что новая кнопка внутри `LinearLayout` перед **Next**.
2. Выделите кнопку. В **Attributes** задайте `id` равным `button_plus`, а `layout_width` и `layout_height` — `wrap_content`.
3. Рядом со свойством `text` нажмите значок выбора ресурса. В окне **Pick a Resource** выберите **+ > String Value**.

   ![Пункт String Value в меню плюса окна Pick a Resource]({{ '/assets/img/android-basics/score-editor-add-string-value.png' | relative_url }})

4. В поле **Resource name** введите `score_add`, в **Resource value** — **הוספת נקודה** («Добавить очко»). Оставьте `strings.xml` и `values` без изменений. Нажмите **OK** для создания строки, затем **OK** в окне выбора, чтобы связать её с кнопкой.

   ![Создание ресурса score_add с надписью «Добавить очко» на иврите]({{ '/assets/img/android-basics/score-editor-score-add-resource.png' | relative_url }})

Строка сохранена в `strings.xml` под именем `score_add`. Кнопка ссылается на неё, так что текст можно менять в одном месте.

</details>

<details markdown="1">
<summary>Способ Б. Добавляем кнопку прибавления в XML</summary>

В `strings.xml` перед `</resources>` добавьте ресурс `score_add` с текстом **הוספת נקודה** («Добавить очко»).

```diff
+    <string name="score_add">הוספת נקודה</string>
 </resources>
```

В `fragment_first.xml` добавьте кнопку **внутри** `LinearLayout` между счётом и **Next**.

```diff
+        <Button
+            android:id="@+id/button_plus"
+            android:layout_width="wrap_content"
+            android:layout_height="wrap_content"
+            android:text="@string/score_add" />
+
         <Button
             android:id="@+id/button_first"
```

</details>

В `FirstFragment.java` добавьте слушатель нажатия внутри `onViewCreated` перед существующим слушателем **Next**.

```diff
         showScore();

+        binding.buttonPlus.setOnClickListener(v -> {
+            score++;
+            showScore();
+        });
+
         binding.buttonFirst.setOnClickListener(v ->
```

`setOnClickListener` регистрирует действие, которое выполнится при нажатии. В `v` Android передаёт нажатый элемент. Здесь мы уже знаем, что это кнопка прибавления. Сначала `score++` увеличивает счёт, затем `showScore()` выводит новое значение.

{: .box-success}
**Проверка.** При новом запуске убедитесь, что виден 0. Трижды нажмите **הוספת נקודה** и проследите, как появляются 1, 2 и 3. Найдите в коде строки, отвечающие за каждое из двух действий при нажатии.

### 5. Самостоятельно добавляем кнопку вычитания

Поместите кнопку с идентификатором `button_minus` после кнопки прибавления перед **Next**. Выберите один из способов и воспользуйтесь предыдущим примером.

<details markdown="1">
<summary>Способ А. Перетаскиваем кнопку вычитания</summary>

Перетащите **Button** между `button_plus` и `button_first`. Задайте `id` равным `button_minus`, ширину и высоту — `wrap_content`. Через выбор ресурса для `text` создайте и выберите строку `score_subtract` с текстом **הפחתת נקודה** («Вычесть очко»), как на шаге 4.

Проверьте **Component Tree**. Надпись, обе кнопки счёта и **Next** должны находиться на одном уровне вложенности внутри `LinearLayout`.

![Дерево компонентов с textview_score, кнопками прибавления, вычитания и Next]({{ '/assets/img/android-basics/score-editor-component-tree.png' | relative_url }})

</details>

<details markdown="1">
<summary>Способ Б. Добавляем кнопку вычитания в XML</summary>

```diff
     <string name="score_add">הוספת נקודה</string>
+    <string name="score_subtract">הפחתת נקודה</string>
 </resources>
```

```diff
+        <Button
+            android:id="@+id/button_minus"
+            android:layout_width="wrap_content"
+            android:layout_height="wrap_content"
+            android:text="@string/score_subtract" />
+
         <Button
             android:id="@+id/button_first"
```

</details>

В Java подключите к `binding.buttonMinus` слушатель, который вычтет одно очко и обновит экран.

До запуска запишите прогноз. Что увидим, если после запуска трижды прибавим и четырежды вычтем очко? А если затем прибавим ещё одно?

<details markdown="1">
<summary>Проверка и решение для вычитания на Java</summary>

```diff
+        binding.buttonMinus.setOnClickListener(v -> {
+            score--;
+            showScore();
+        });
         binding.buttonFirst.setOnClickListener(v ->
```

После первой серии нажатий увидим −1. Следующее прибавление вернёт 0. Оба слушателя меняют одно поле и вызывают один метод вывода.

</details>

{: .box-success}
**Здесь можно закончить урок 1.** Покажите однокласснику, как получить отрицательное число и вернуться к нулю. Попросите найти строку, которая изменила счёт, и строку, которая вывела его. Сохраните `ScoreCounter` для сравнения. На следующем уроке создадим отдельный проект.

## Часть В. Дополнительное занятие

**Добавьте сброс.** Придумайте кнопку, которая присваивает `score` значение 0 и показывает результат. Создайте кнопку и строку в графическом редакторе или в XML, затем подключите слушатель на Java. Проверьте сброс при положительном и отрицательном счёте. После сброса прибавьте очко и убедитесь, что видите 1.

<details markdown="1">
<summary>Способ А. Перетаскиваем кнопку сброса</summary>

Перетащите **Button** между `button_minus` и `button_first`, укажите `id` равным `button_reset`, ширину и высоту — `wrap_content`. Создайте и выберите строковый ресурс `score_reset` со значением **איפוס** («Сброс»).

</details>

<details markdown="1">
<summary>Способ Б. Добавляем кнопку сброса в XML</summary>

В `strings.xml` перед `</resources>` добавьте строку для сброса.

```xml
<string name="score_reset">איפוס</string>
```

В `fragment_first.xml` вставьте кнопку после вычитания перед **Next**.

```xml
<Button
    android:id="@+id/button_reset"
    android:layout_width="wrap_content"
    android:layout_height="wrap_content"
    android:text="@string/score_reset" />
```

</details>

<details markdown="1">
<summary>Решение для слушателя сброса на Java</summary>

В `onViewCreated` добавьте слушатель перед слушателем **Next**.

```java
binding.buttonReset.setOnClickListener(v -> {
    score = 0;
    showScore();
});
```

</details>

**Небольшой опыт.** Что произойдёт, если вычитание изменит `score`, но пропустит `showScore()`? Временно закомментируйте этот вызов в слушателе вычитания. Начните с 0, дважды вычтите очко и один раз прибавьте. Запишите, что видно на каждом шаге, и объясните последнее число. Верните вызов и повторите опыт.

{% code_diff %}
         binding.buttonMinus.setOnClickListener(v -> {
             score--;
-            showScore();
+            // showScore();
         });
{% endcode_diff %}

<details markdown="1">
<summary>Какой результат ожидается?</summary>

После двух вычитаний виден 0, хотя `score` уже равен −2. Прибавление меняет его на −1 и вызывает `showScore()`. Теперь на экране −1.

</details>

Упражнение основано на главе Асафа Амира об основах программирования из [конспектов AppSchool]({{ '/android/asaf/001asafAndroidChapters' | relative_url }}).

{% include android/basics-nav.md %}
