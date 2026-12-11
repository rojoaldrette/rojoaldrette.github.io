---
layout: research
title: Artículos reseñados
section: research
permalink: /research/papers.html
wide: true
---
<div class="catalog papers-page" id="papers-app">
  <p class="catalog-intro research-intro">Papers que he leído, con reseña completa en su propia página.</p>

  <div class="catalog-layout">
    <aside class="catalog-sidebar">
      <details class="catalog-filters" id="paper-filters" open>
        <summary>Filtros</summary>
        <div class="filter-group">
          <button type="button" class="filter-clear" id="paper-clear">Mostrar todos</button>
        </div>
        <div class="filter-group"><h3>Temas</h3><div id="paper-tag-filters"></div></div>
      </details>
    </aside>

    <section class="catalog-results">
      <div class="catalog-toolbar">
        <input id="paper-search" type="search" placeholder="Buscar por título, autor o tema..." aria-label="Buscar artículos">
        <select id="paper-sort" aria-label="Ordenar">
          <option value="recent">Leídos recientemente</option>
          <option value="rating">Mejor calificados</option>
          <option value="year">Año de publicación</option>
          <option value="title">Título (A–Z)</option>
        </select>
        <span id="paper-count" class="catalog-count"></span>
      </div>

      <div class="pill-grid" id="paper-list">
        {%- assign papers = site.papers | sort: 'date' | reverse %}
        {%- for paper in papers %}
        <article class="pill-card paper-card"
          data-index="{{ forloop.index0 }}"
          data-title="{{ paper.title | escape }}"
          data-authors="{{ paper.authors | escape }}"
          data-year="{{ paper.year }}"
          data-rating="{{ paper.rating }}"
          data-tags="{{ paper.tags | jsonify | escape }}">
          <h3><a href="{{ paper.url | relative_url }}">{{ paper.title }}</a></h3>
          <p class="pill-card-meta">
            {{ paper.authors }} &middot; {{ paper.year }}
            {%- if paper.rating %} &middot; {{ paper.rating }}/5{% endif %}
          </p>
          {%- if paper.tags %}
          <p class="pill-card-tags">{% for t in paper.tags %}{% include tag.html tag=t catalog=site.data.research_tags.tags %}{% endfor %}</p>
          {%- endif %}
          <p class="pill-card-text">
            {%- if paper.summary %}{{ paper.summary }}
            {%- else %}{{ paper.excerpt | strip_html | truncatewords: 35 }}{% endif -%}
          </p>
          <a class="read-more" href="{{ paper.url | relative_url }}">leer reseña completa &rarr;</a>
        </article>
        {%- endfor %}
      </div>
      <p id="paper-empty" class="catalog-empty" hidden>No hay artículos que coincidan con estos filtros.</p>
    </section>
  </div>
</div>

<script>
window.paperCatalog = { tags: {{ site.data.research_tags.tags | jsonify }} };
</script>
<script src="{{ '/assets/js/taxonomy.js' | relative_url }}"></script>
<script src="{{ '/assets/js/papers.js' | relative_url }}"></script>
