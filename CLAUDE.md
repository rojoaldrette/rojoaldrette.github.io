# rojoaldrette.github.io

Esta es mi página de github! Hola Inmundo

Sitio personal en **Jekyll**, construido por GitHub Pages directo desde `main`
(sin Gemfile ni workflow propio, así que solo se pueden usar plugins permitidos por GitHub Pages).
URL: https://rojoaldrette.github.io

## Estructura

- `index.md`: portada con dos caminos, **Research** y **Fun**.
- `_layouts/`: `default` → `research` / `fun` → `paper`, `project`, `book`, `movie`.
  El CSS por sección se elige con `page.section` (`assets/css/research.css` o `fun.css`; `main.css` es común).
  `wide: true` en el front matter da un contenedor de 1400px en vez de 860px.
- **Research** (`research/`):
  - `index.md`: 3 tarjetas → Mi información, Proyectos, Artículos.
  - `about.md` lee `_data/profile.yml` (headline, bio, cv, github, email, links). El CV vive en `assets/files/`.
  - `projects.md` lista `_projects/` agrupados por estado (`_data/project_status.yml`).
    Un proyecto: `title, status, started, summary, tags, papers (slugs de _papers), links, log [{date, title, note}]` + cuerpo (contexto).
  - `papers.md` lista `_papers/` con buscador, filtros y orden (`assets/js/papers.js`).
    Un paper: `title, authors, year, date (lectura), url_source, tags, rating (1-5), summary` + reseña.
- **Fun** (`fun/`): libros (`_books/`), pelis (`_movies/`) y videos.
  - `_data/videos.yml`: `title, url, channel, date_added, tags, score (0-10, opcional), review`.
    `fun/videos.md` mete los datos como JSON y `assets/js/videos.js` arma el catálogo.
    El filtro "★ 10/10" = `score >= 10`. Los canales del filtro salen del campo `channel`.
  - `_data/channels.yml`: solo canales *recomendados* (`name, url, description`).

## Temas (tags)

- En videos, papers y proyectos los temas son **texto libre**: se normalizan (minúsculas, sin acentos, `_`)
  y se buscan en el catálogo por id **o** por nombre. Si no existen, aparecen solos como tema raíz.
- Catálogos: `_data/video_tags.yml` y `_data/research_tags.yml` (papers + proyectos), formato
  `tags: [{id, name, parent}]`. Sirven para dar nombre bonito y jerarquía.
- Lógica en JS: `assets/js/taxonomy.js` (compartido). En Liquid: `_includes/tag.html`.
- Los catálogos de los filtros solo muestran temas con al menos una entrada (con conteo).

## Catálogos con filtros (videos y artículos)

Layout común en `main.css` (`.catalog-*`): en escritorio dos paneles con scroll propio
(filtros | resultados) a la altura de la ventana; en móvil una columna con filtros en `<details>`.

## Agregar contenido

- **Desde el navegador:** https://rojoaldrette.github.io/admin/ (Sveltia CMS, configurado en `admin/config.yml`).
  Se entra con "Sign In with Token" usando un token fine-grained de GitHub (Contents: read & write en este repo).
  Cada guardado es un commit a `main`; Pages tarda ~1 min en publicar. Hacer `git pull` antes de editar local.
- **A mano:** editar los archivos de arriba y hacer push. Si se agrega un campo nuevo, actualizar también `admin/config.yml`.

## Convenciones

- Contenido y UI en español.
- Videos: poner solo los temas más específicos (los padres se infieren).
- No excluir `admin/` en `_config.yml`.
- El CMS reescribe los YAML que edita: se pierden los comentarios y el formato manual de esos archivos.
- No hay Jekyll local: probar en el sitio publicado. Para probar JS se puede usar
  `ELECTRON_RUN_AS_NODE=1` con el ejecutable de Positron como Node.
