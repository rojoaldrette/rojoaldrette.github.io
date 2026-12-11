---
layout: research
title: Research
section: research
permalink: /research/
---
<p class="research-intro">Notas sobre en qué estoy trabajando o pensando actualmente.</p>

<div class="research-cards">
  <a class="research-card" href="{{ '/research/about/' | relative_url }}">
    <span class="research-card-num">01</span>
    <h2>Mi información</h2>
    <p>Quién soy, mi CV y dónde encontrarme.</p>
    <span class="research-card-go">Ver perfil &rarr;</span>
  </a>
  <a class="research-card" href="{{ '/research/projects/' | relative_url }}">
    <span class="research-card-num">02</span>
    <h2>Proyectos de investigación</h2>
    <p>Lo que estoy investigando y la bitácora de lo que voy encontrando.</p>
    <span class="research-card-go">{{ site.projects.size }} {% if site.projects.size == 1 %}proyecto{% else %}proyectos{% endif %} &rarr;</span>
  </a>
  <a class="research-card" href="{{ '/research/papers.html' | relative_url }}">
    <span class="research-card-num">03</span>
    <h2>Artículos reseñados</h2>
    <p>Papers que he leído, con notas y reseña.</p>
    <span class="research-card-go">{{ site.papers.size }} {% if site.papers.size == 1 %}artículo{% else %}artículos{% endif %} &rarr;</span>
  </a>
</div>
