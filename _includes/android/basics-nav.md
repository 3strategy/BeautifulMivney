{%- assign lessons = site.data.android_basics -%}
{%- assign prev_index = page.lesson | minus: 2 -%}
{%- assign next_index = page.lesson -%}
<nav aria-label="ניווט בשיעורי אנדרואיד לכיתה י״א" markdown="1">
{% if page.lesson > 1 %}[הקודם · {{ page.lesson | minus: 1 }} — {{ lessons[prev_index].title }}]({{ lessons[prev_index].url | relative_url }}){: data-sequence-nav="prev"} · {% endif %}[מפת י״א · {{ page.lesson }} מתוך {{ lessons.size }}]({{ '/android/basics/' | relative_url }}){% if page.lesson < lessons.size %} · [הבא · {{ page.lesson | plus: 1 }} — {{ lessons[next_index].title }}]({{ lessons[next_index].url | relative_url }}){: data-sequence-nav="next"}{% endif %}
</nav>

{% if include.opening %}
{% assign current_index = page.lesson | minus: 1 %}
{% assign current = lessons[current_index] %}
{% if current.template %}
**פרויקט חדש** · `{{ current.project }}` בתבנית **{{ current.template }}**.{% if page.lesson == 2 %} שמרו את `ScoreCounter` להשוואה וצרו את הפרויקט החדש בתיקייה נפרדת.{% endif %}
{% else %}
**ממשיכים באותו פרויקט** · פתחו את `{{ current.project }}` במצב שבו סיימתם את שיעור {{ page.lesson | minus: 1 }}.
{% endif %}
{% endif %}
