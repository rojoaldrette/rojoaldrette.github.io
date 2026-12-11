/* papers.js — filtros, búsqueda y orden de /research/papers.html.
   Las tarjetas ya vienen renderizadas por Jekyll; aquí solo se ocultan y reordenan. */
(function () {
  const $ = id => document.getElementById(id);
  const list = $('paper-list');
  if (!list) return;

  const cards = [...list.querySelectorAll('.paper-card')];
  const tagLists = cards.map(c => { try { return JSON.parse(c.dataset.tags || '[]') || []; } catch (e) { return []; } });
  const tax = Taxonomy.create((window.paperCatalog || {}).tags, tagLists);

  const papers = cards.map((el, i) => {
    const keys = tax.keys(tagLists[i]);
    const d = el.dataset;
    return {
      el, keys,
      index: Number(d.index),
      title: d.title || '',
      year: Number(d.year) || 0,
      rating: d.rating === '' ? -1 : Number(d.rating),
      text: [d.title, d.authors, ...tagLists[i], ...keys.map(tax.label)].join(' ').toLowerCase()
    };
  });

  const selected = new Set();
  const search = $('paper-search'), sort = $('paper-sort');
  Taxonomy.collapseOnMobile($('paper-filters'));
  tax.renderTree($('paper-tag-filters'), selected, render);

  const sorters = {
    recent: (a, b) => a.index - b.index,          // Jekyll ya los manda por fecha de lectura
    rating: (a, b) => b.rating - a.rating || a.index - b.index,
    year: (a, b) => b.year - a.year || a.index - b.index,
    title: (a, b) => a.title.localeCompare(b.title, 'es', { sensitivity: 'base' })
  };

  function render() {
    const q = search.value.trim().toLowerCase();
    let shown = 0;
    papers.slice().sort(sorters[sort.value] || sorters.recent).forEach(p => {
      const ok = (!q || p.text.includes(q)) && tax.matches(p.keys, selected);
      p.el.hidden = !ok;
      if (ok) shown++;
      list.appendChild(p.el);
    });
    $('paper-count').textContent = shown + (shown === 1 ? ' artículo' : ' artículos');
    $('paper-empty').hidden = shown !== 0;
  }

  search.addEventListener('input', render);
  sort.addEventListener('change', render);
  $('paper-clear').addEventListener('click', () => {
    selected.clear(); search.value = '';
    document.querySelectorAll('#paper-tag-filters input').forEach(i => { i.checked = false; });
    render();
  });
  render();
})();
