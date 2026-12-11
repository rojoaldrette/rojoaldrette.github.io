/* taxonomy.js — temas jerárquicos compartidos por videos y artículos.
 *
 * Los temas de cada entrada son texto libre ("Econometría", "econometria", ...).
 * Se normalizan a una clave (minúsculas, sin acentos, "_" en vez de espacios) y se
 * buscan en el catálogo por id o por nombre. Si no existen, se crean al vuelo como
 * temas raíz, así que agregar un tema nuevo desde el CMS es solo escribirlo.
 */
(function () {
  function slug(s) {
    return String(s == null ? '' : s)
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '');
  }

  function create(catalog, tagLists) {
    const nodes = {};   // clave -> { key, name, parent }
    const alias = {};   // slug de id o nombre -> clave

    (catalog || []).forEach(t => {
      const k = slug(t.id || t.name);
      if (!k) return;
      nodes[k] = { key: k, name: t.name || t.id, parent: t.parent ? slug(t.parent) : null };
      alias[k] = k;
      if (t.name) alias[slug(t.name)] = k;
    });

    function key(raw) {
      const s = slug(raw);
      if (!s) return '';
      if (alias[s]) return alias[s];
      nodes[s] = { key: s, name: String(raw).trim(), parent: null };
      alias[s] = s;
      return s;
    }

    function keys(list) {
      return [...new Set((list || []).map(key).filter(Boolean))];
    }

    function ancestors(k) {
      const out = [], seen = new Set();
      let cur = k;
      while (cur && nodes[cur] && !seen.has(cur)) {
        out.push(cur); seen.add(cur);
        cur = nodes[cur].parent;
      }
      return out;
    }

    function label(k) { return nodes[k] ? nodes[k].name : k; }

    // Cuántas entradas caen en cada tema (contando descendientes).
    const counts = {};
    (tagLists || []).forEach(list => {
      const hit = new Set();
      keys(list).forEach(k => ancestors(k).forEach(a => hit.add(a)));
      hit.forEach(a => { counts[a] = (counts[a] || 0) + 1; });
    });

    // Un padre que no existe en el catálogo se trata como raíz.
    function parentOf(k) {
      const p = nodes[k].parent;
      return p && nodes[p] ? p : null;
    }

    function matches(itemKeys, selected) {
      for (const s of selected) {
        if (!itemKeys.some(k => ancestors(k).includes(s))) return false;
      }
      return true;
    }

    // Árbol de checkboxes; solo muestra temas que tienen al menos una entrada.
    function renderTree(container, selected, onChange) {
      container.innerHTML = '';
      function build(parent, depth) {
        return Object.values(nodes)
          .filter(n => parentOf(n.key) === parent && counts[n.key])
          .sort((a, b) => a.name.localeCompare(b.name, 'es', { sensitivity: 'base' }))
          .map(n => {
            const wrap = document.createElement('div');
            wrap.className = 'tag-node';
            wrap.style.setProperty('--tag-depth', depth);
            const lab = document.createElement('label');
            lab.className = 'tag-check';
            const input = document.createElement('input');
            input.type = 'checkbox';
            input.checked = selected.has(n.key);
            input.addEventListener('change', () => {
              input.checked ? selected.add(n.key) : selected.delete(n.key);
              onChange();
            });
            const text = document.createElement('span');
            text.textContent = n.name;
            const count = document.createElement('span');
            count.className = 'tag-count';
            count.textContent = counts[n.key];
            lab.append(input, text, count);
            wrap.append(lab);
            build(n.key, depth + 1).forEach(c => wrap.appendChild(c));
            return wrap;
          });
      }
      build(null, 0).forEach(n => container.appendChild(n));
    }

    return { key, keys, label, ancestors, matches, renderTree };
  }

  // En pantallas angostas los filtros arrancan colapsados.
  function collapseOnMobile(details) {
    if (details && window.matchMedia('(max-width: 760px)').matches) details.open = false;
  }

  window.Taxonomy = { slug, create, collapseOnMobile };
})();
