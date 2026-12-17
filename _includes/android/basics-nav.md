{%- if page.lang == 'ru' -%}
  {%- assign lessons = site.data.android_basics_ru -%}
  {%- assign map_url = '/android/basics/ru/' -%}
  {%- assign nav_label = 'Android для 11 класса' -%}
  {%- assign prev_label = 'Назад' -%}
  {%- assign next_label = 'Далее' -%}
  {%- capture map_label -%}Карта курса · {{ page.lesson }} из {{ lessons.size }}{%- endcapture -%}
{%- else -%}
  {%- assign lessons = site.data.android_basics -%}
  {%- assign map_url = '/android/basics/' -%}
  {%- assign nav_label = 'ניווט בשיעורי אנדרואיד לכיתה י״א' -%}
  {%- assign prev_label = 'הקודם' -%}
  {%- assign next_label = 'הבא' -%}
  {%- capture map_label -%}מפת י״א · {{ page.lesson }} מתוך {{ lessons.size }}{%- endcapture -%}
{%- endif -%}
{%- assign prev_index = page.lesson | minus: 2 -%}
{%- assign next_index = page.lesson -%}
<nav aria-label="{{ nav_label }}" markdown="1">
{% if page.lesson > 1 %}[{{ prev_label }} · {{ page.lesson | minus: 1 }} — {{ lessons[prev_index].title }}]({{ lessons[prev_index].url | relative_url }}){: data-sequence-nav="prev"} · {% endif %}[{{ map_label }}]({{ map_url | relative_url }}){% if page.lesson < lessons.size %} · [{{ next_label }} · {{ page.lesson | plus: 1 }} — {{ lessons[next_index].title }}]({{ lessons[next_index].url | relative_url }}){: data-sequence-nav="next"}{% endif %}
</nav>

{% if include.opening %}
{% assign current_index = page.lesson | minus: 1 %}
{% assign current = lessons[current_index] %}
{% if page.lang == 'ru' %}
{% if current.template %}
**Новый проект** · `{{ current.project }}` по шаблону **{{ current.template }}**.{% if page.lesson == 2 %} Сохраните `ScoreCounter` для сравнения. Используйте отдельную папку и другое имя пакета.{% endif %}
{% else %}
**Продолжаем в том же проекте** · Откройте `{{ current.project }}` в том состоянии, в котором закончили урок {{ page.lesson | minus: 1 }}.
{% endif %}
{% elsif current.template %}
**פרויקט חדש** · `{{ current.project }}` בתבנית **{{ current.template }}**.{% if page.lesson == 2 %} שמרו את `ScoreCounter` להשוואה וצרו את הפרויקט החדש בתיקייה נפרדת.{% endif %}
{% else %}
**ממשיכים באותו פרויקט** · פתחו את `{{ current.project }}` במצב שבו סיימתם את שיעור {{ page.lesson | minus: 1 }}.
{% endif %}
{% endif %}
