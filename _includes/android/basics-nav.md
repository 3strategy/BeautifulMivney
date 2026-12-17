{%- assign lessons = site.data.android_basics -%}
{%- assign prev_index = page.lesson | minus: 2 -%}
{%- assign next_index = page.lesson -%}
<nav aria-label="ניווט בשיעורי אנדרואיד לכיתה י״א" markdown="1">
{% if page.lesson > 1 %}[הקודם · {{ page.lesson | minus: 1 }} — {{ lessons[prev_index].title }}]({{ lessons[prev_index].url | relative_url }}){: data-sequence-nav="prev"} · {% endif %}[מפת י״א · {{ page.lesson }} מתוך {{ lessons.size }}]({{ '/android/basics/' | relative_url }}){% if page.lesson < lessons.size %} · [הבא · {{ page.lesson | plus: 1 }} — {{ lessons[next_index].title }}]({{ lessons[next_index].url | relative_url }}){: data-sequence-nav="next"}{% endif %}
</nav>
