---
layout: research
title: Papers
section: research
permalink: /research/papers.html
---
Papers que he leído, con reseña completa en su propia página.

{%- assign paper_tags = site.data.paper_tags.tags %}
{%- assign papers = site.papers | sort: 'date' | reverse %}
{%- if papers.size == 0 %}
<p>Todavía no hay papers aquí.</p>
{%- endif %}
<div class="papers-list">
{%- for paper in papers -%}
  <article class="paper-entry">
    <h3><a href="{{ paper.url | relative_url }}">{{ paper.title }}</a></h3>
    <p class="paper-meta">
      {{ paper.authors }} &middot; {{ paper.year }}
      {%- if paper.tags %} &middot;
        {%- for tag_id in paper.tags %}
          {%- assign tag = paper_tags | where: 'id', tag_id | first %}
          <span class="tag">{% if tag %}{{ tag.name }}{% else %}{{ tag_id }}{% endif %}</span>
        {%- endfor -%}
      {%- endif %}
    </p>
    <p class="paper-review">
      {%- if paper.summary %}{{ paper.summary }}
      {%- else %}{{ paper.excerpt | strip_html | truncatewords: 35 }}{% endif -%}
    </p>
    <a class="read-more" href="{{ paper.url | relative_url }}">leer reseña completa &rarr;</a>
  </article>
{%- endfor -%}
</div>
