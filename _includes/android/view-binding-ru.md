<details open markdown="1"><summary>Переходим на View Binding</summary>

View Binding создаёт класс со ссылками на элементы из XML. Теперь не нужно искать каждый элемент через `findViewById`. Код становится короче, а ошибки в идентификаторах и типах можно обнаружить раньше.

### Шаг 1. Включаем View Binding в Gradle

Откройте `build.gradle.kts (Module :app)` и добавьте `buildFeatures`.

```diff
 android {
     namespace = "{{ include.namespace }}"
     compileSdk {
         version = release({{ include.compile_sdk | default: 36 }})
     }

+    buildFeatures {
+        viewBinding = true
+    }
+
     defaultConfig {
         ...
     }
 }
```

{: .box-success}
После изменения синхронизируйте Gradle ![Sync]({{ '/assets/img/gradle_sync_elephant_gray.svg' | relative_url }}). Затем соберите проект и убедитесь, что Android Studio сгенерировала класс `ActivityMainBinding`.

### Шаг 2. Переводим `MainActivity` на View Binding

Откройте `MainActivity.java`. Рядом с другими инструкциями импорта добавьте следующую строку.

```java
import {{ include.namespace }}.databinding.ActivityMainBinding;
```

В теле класса **над `@Override` и вне `onCreate`** добавьте поле `binding`. Сравните начало `onCreate` в двух столбцах. Замените красные строки зелёными на том же месте. Сохраните код после `});`, если он есть.

<div class="two-columns before-after binding-start-comparison" dir="rtl">
<div markdown="1" class="column">

#### До

    {% highlight diff mark_lines="2 4" %}
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        EdgeToEdge.enable(this);
-        setContentView(R.layout.activity_main);
-        ViewCompat.setOnApplyWindowInsetsListener(findViewById(R.id.main), (v, insets) -> {
            Insets systemBars = insets.getInsets(WindowInsetsCompat.Type.systemBars());
            v.setPadding(systemBars.left, systemBars.top, systemBars.right, systemBars.bottom);
            return insets;
        });
    {% endhighlight %}

</div>
<div markdown="1" class="column">

#### После

    {% highlight diff mark_lines="4 6" %}
+    private ActivityMainBinding binding;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        EdgeToEdge.enable(this);

+        binding = ActivityMainBinding.inflate(getLayoutInflater());
+        setContentView(binding.getRoot());
+        ViewCompat.setOnApplyWindowInsetsListener(binding.main, (v, insets) -> {
            Insets systemBars = insets.getInsets(WindowInsetsCompat.Type.systemBars());
            v.setPadding(systemBars.left, systemBars.top, systemBars.right, systemBars.bottom);
            return insets;
        });
    {% endhighlight %}

</div>
</div>

Вызов `inflate` создаёт элементы из `activity_main.xml`, а `setContentView(binding.getRoot())` показывает экран. Через `binding.main` обращаемся к элементу с идентификатором `@+id/main`, для которого настраиваем отступы.

<details markdown="1">
<summary>Подробное сравнение изменений в onCreate</summary>

Здесь выделены изменения внутри строк `onCreate`.

{% code_diff %}
 @Override
 protected void onCreate(Bundle savedInstanceState) {
     super.onCreate(savedInstanceState);
     EdgeToEdge.enable(this);
-    setContentView(R.layout.activity_main);
-    ViewCompat.setOnApplyWindowInsetsListener(findViewById(R.id.main), (v, insets) -> {
+    binding = ActivityMainBinding.inflate(getLayoutInflater());
+    setContentView(binding.getRoot());
+    ViewCompat.setOnApplyWindowInsetsListener(binding.main, (v, insets) -> {
         Insets systemBars = insets.getInsets(WindowInsetsCompat.Type.systemBars());
         v.setPadding(systemBars.left, systemBars.top, systemBars.right, systemBars.bottom);
         return insets;
     });
 }
{% endcode_diff %}

Если начали с `onCreate`, создать поле поможет Android Studio. Щёлкните правой кнопкой по `binding` и выберите **Show Context Actions**, затем **Create field**. Сверьте поле и импорт с примерами выше.

![Команда Create field в меню Android Studio]({{ '/assets/img/hex5/make-binding-a-field-context-menu.png' | relative_url }})

</details>

</details>
