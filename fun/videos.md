---
layout: fun
title: Videos
section: fun
permalink: /fun/videos.html
wide: true
---

<div class="catalog videos-page" id="videos-app">
  <p class="catalog-intro">Videos que me gustan, organizados por temas. Puedes explorar libremente o filtrar por cualquier nivel de la taxonomía.</p>

  <div class="catalog-layout">
    <aside class="catalog-sidebar">
      <details class="catalog-filters" id="video-filters" open>
        <summary>Filtros</summary>
        <div class="filter-group">
          <button type="button" class="filter-clear" id="video-clear">Mostrar todos</button>
        </div>
        <div class="filter-group">
          <h3>Calidad</h3>
          <label class="tag-check"><input type="checkbox" id="video-featured"><span>★ 10/10</span></label>
        </div>
        <div class="filter-group"><h3>Temas</h3><div id="video-tag-filters"></div></div>
        <div class="filter-group"><h3>Canales</h3><div id="video-channel-filters"></div></div>
      </details>
    </aside>

    <section class="catalog-results">
      <div class="catalog-toolbar">
        <input id="video-search" type="search" placeholder="Buscar videos..." aria-label="Buscar videos">
        <select id="video-sort" aria-label="Ordenar">
          <option value="recent">Más recientes</option>
          <option value="score">Mejor calificados</option>
          <option value="title">Título (A–Z)</option>
        </select>
        <span id="video-count" class="catalog-count"></span>
      </div>
      <div id="video-list" class="videos-list"></div>
      <p id="video-empty" class="catalog-empty" hidden>No hay videos que coincidan con estos filtros.</p>
    </section>
  </div>

  {%- assign recommended = site.data.channels -%}
  {%- if recommended and recommended.size > 0 %}
  <section class="recommended-channels">
    <h2>Canales que recomiendo</h2>
    <div class="channel-list">
      {% for channel in recommended %}
        <a class="channel-card" href="{{ channel.url }}" target="_blank" rel="noopener noreferrer">
          <h3>{{ channel.name }}</h3>
          <p>{{ channel.description }}</p>
          <span>YouTube &rarr;</span>
        </a>
      {% endfor %}
    </div>
  </section>
  {%- endif %}
</div>

<script>
window.videoCatalog = {
  videos: {{ site.data.videos | jsonify }},
  tags: {{ site.data.video_tags.tags | jsonify }}
};
</script>
<script src="{{ '/assets/js/taxonomy.js' | relative_url }}"></script>
<script src="{{ '/assets/js/videos.js' | relative_url }}"></script>
