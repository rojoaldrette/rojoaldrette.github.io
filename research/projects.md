---
layout: research
title: Proyectos de investigación
section: research
permalink: /research/projects/
---
<p class="research-intro">Lo que estoy investigando ahora y lo que ya quedó. Cada proyecto tiene su bitácora con lo que voy encontrando.</p>

{%- if site.projects.size == 0 %}
<p class="muted">Todavía no hay proyectos aquí.</p>
{%- endif %}

{%- for status in site.data.project_status %}
  {%- assign group = site.projects | where: 'status', status.id | sort: 'started' | reverse %}
  {%- if group.size > 0 %}
<section class="project-group">
  <h2 class="project-group-title">{{ status.name }}</h2>
  <div class="pill-grid">
    {%- for project in group %}
    {%- assign last_update = project.log | map: 'date' | sort | last %}
    <a class="pill-card project-card" href="{{ project.url | relative_url }}">
      <div class="pill-card-top">
        <h3>{{ project.title }}</h3>
        <span class="status status-{{ project.status }}">{{ status.name }}</span>
      </div>
      {%- if project.summary %}<p class="pill-card-text">{{ project.summary }}</p>{% endif %}
      {%- if project.tags %}
      <p class="pill-card-tags">{% for t in project.tags %}{% include tag.html tag=t catalog=site.data.research_tags.tags %}{% endfor %}</p>
      {%- endif %}
      <p class="pill-card-meta">
        {%- if project.started %}Desde {{ project.started | date: '%m/%Y' }}{% endif %}
        {%- if project.log and project.log.size > 0 %} &middot; {{ project.log.size }} {% if project.log.size == 1 %}nota{% else %}notas{% endif %}{% endif %}
        {%- if last_update %} &middot; actualizado {{ last_update | date: '%d/%m/%Y' }}{% endif %}
      </p>
    </a>
    {%- endfor %}
  </div>
</section>
  {%- endif %}
{%- endfor %}
