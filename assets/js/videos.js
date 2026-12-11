/* videos.js — catálogo de /fun/videos.html. Datos en window.videoCatalog. */
(function () {
  const data = window.videoCatalog || {};
  const raw = data.videos || [];
  const tax = Taxonomy.create(data.tags, raw.map(v => v.tags || []));

  const videos = raw.map((v, i) => {
    const score = v.score === '' || v.score == null || isNaN(Number(v.score)) ? null : Number(v.score);
    const keys = tax.keys(v.tags || []);
    return {
      ...v, i, score, keys,
      text: [v.title, v.review, v.channel, ...keys.map(tax.label)].join(' ').toLowerCase()
    };
  });

  const $ = id => document.getElementById(id);
  const list = $('video-list'), count = $('video-count'), empty = $('video-empty');
  const search = $('video-search'), sort = $('video-sort'), featured = $('video-featured');
  const selectedTags = new Set(), selectedChannels = new Set();

  Taxonomy.collapseOnMobile($('video-filters'));
  tax.renderTree($('video-tag-filters'), selectedTags, render);

  // Canales: salen de los propios videos.
  const channelCounts = {};
  videos.forEach(v => { if (v.channel) channelCounts[v.channel] = (channelCounts[v.channel] || 0) + 1; });
  Object.keys(channelCounts)
    .sort((a, b) => a.localeCompare(b, 'es', { sensitivity: 'base' }))
    .forEach(name => {
      const label = document.createElement('label'); label.className = 'tag-check';
      const input = document.createElement('input'); input.type = 'checkbox';
      input.addEventListener('change', () => { input.checked ? selectedChannels.add(name) : selectedChannels.delete(name); render(); });
      const text = document.createElement('span'); text.textContent = name;
      const c = document.createElement('span'); c.className = 'tag-count'; c.textContent = channelCounts[name];
      label.append(input, text, c);
      $('video-channel-filters').appendChild(label);
    });

  const byRecent = (a, b) => String(b.date_added || '').localeCompare(String(a.date_added || '')) || b.i - a.i;
  const sorters = {
    recent: byRecent,
    score: (a, b) => (b.score ?? -1) - (a.score ?? -1) || byRecent(a, b),
    title: (a, b) => String(a.title).localeCompare(String(b.title), 'es', { sensitivity: 'base' })
  };

  function matches(v, q) {
    if (q && !v.text.includes(q)) return false;
    if (featured.checked && !(v.score >= 10)) return false;
    if (selectedChannels.size && !selectedChannels.has(v.channel)) return false;
    return tax.matches(v.keys, selectedTags);
  }

  function esc(s) {
    return String(s ?? '').replace(/[&<>'"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[c]));
  }

  function youtubeId(url) {
    try {
      const u = new URL(url);
      if (u.hostname.includes('youtu.be')) return u.pathname.slice(1);
      if (u.searchParams.get('v')) return u.searchParams.get('v');
      const parts = u.pathname.split('/');
      const i = parts.findIndex(p => p === 'embed' || p === 'shorts' || p === 'live');
      return i !== -1 && parts[i + 1] ? parts[i + 1] : '';
    } catch (e) { return ''; }
  }

  function scoreBadge(s) {
    if (s == null) return '';
    if (s >= 10) return '<span class="video-score is-ten">★ 10/10</span>';
    return `<span class="video-score">${Number.isInteger(s) ? s : s.toFixed(1)}/10</span>`;
  }

  function card(v) {
    const article = document.createElement('article');
    article.className = 'video-card' + (v.score >= 10 ? ' is-featured' : '');
    const id = youtubeId(v.url);
    const thumb = id ? `https://img.youtube.com/vi/${encodeURIComponent(id)}/hqdefault.jpg` : '';
    const tags = v.keys.map(k => `<span class="tag">${esc(tax.label(k))}</span>`).join('');
    article.innerHTML = `
      ${thumb ? `<a class="video-thumbnail-link" href="${esc(v.url)}" target="_blank" rel="noopener noreferrer">
        <img class="video-thumbnail" src="${thumb}" alt="Miniatura de ${esc(v.title)}" loading="lazy">
        <span class="video-play">▶</span>
      </a>` : ''}
      <div class="video-card-content">
        <div class="video-card-top">
          <div><h2>${esc(v.title)}</h2><p class="item-meta">${esc(v.channel)}</p></div>
          ${scoreBadge(v.score)}
        </div>
        <div class="video-tags">${tags}</div>
        ${v.review ? `<p class="item-review">${esc(v.review)}</p>` : ''}
        <a class="video-watch" href="${esc(v.url)}" target="_blank" rel="noopener noreferrer">Ver en YouTube &rarr;</a>
      </div>`;
    return article;
  }

  function render() {
    const q = search.value.trim().toLowerCase();
    const shown = videos.filter(v => matches(v, q)).sort(sorters[sort.value] || byRecent);
    list.replaceChildren(...shown.map(card));
    count.textContent = shown.length + (shown.length === 1 ? ' video' : ' videos');
    empty.hidden = shown.length !== 0;
  }

  search.addEventListener('input', render);
  sort.addEventListener('change', render);
  featured.addEventListener('change', render);
  $('video-clear').addEventListener('click', () => {
    selectedTags.clear(); selectedChannels.clear();
    featured.checked = false; search.value = '';
    document.querySelectorAll('#video-tag-filters input, #video-channel-filters input').forEach(i => { i.checked = false; });
    render();
  });
  render();
})();
