---
layout: research
title: Mi información
section: research
permalink: /research/about/
---
{%- assign p = site.data.profile %}
<div class="profile">
  {%- if p.headline and p.headline != '' %}
  <p class="profile-headline">{{ p.headline }}</p>
  {%- endif %}

  <div class="profile-links">
    {%- if p.cv and p.cv != '' %}
    <a class="btn btn-primary" href="{{ p.cv | relative_url }}" target="_blank" rel="noopener">CV (PDF)</a>
    {%- endif %}
    {%- if p.github and p.github != '' %}
    <a class="btn" href="{{ p.github }}" target="_blank" rel="noopener">GitHub</a>
    {%- endif %}
    {%- if p.email and p.email != '' %}
    <a class="btn" href="mailto:{{ p.email }}">Correo</a>
    {%- endif %}
    {%- for link in p.links %}
    <a class="btn" href="{{ link.url }}" target="_blank" rel="noopener">{{ link.label }}</a>
    {%- endfor %}
  </div>

  <div class="profile-bio entry-body">
    {%- if p.bio and p.bio != '' %}
    {{ p.bio | markdownify }}
    {%- else %}
    <p class="muted">Pronto escribiré algo aquí.</p>
    {%- endif %}
  </div>
</div>
