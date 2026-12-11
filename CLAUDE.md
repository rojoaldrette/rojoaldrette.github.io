# rojoaldrette.github.io

Esta es mi página de github! Hola Inmundo

Sitio personal en **Jekyll**, construido por GitHub Pages directo desde `main`
(sin Gemfile ni workflow propio, así que solo se pueden usar plugins permitidos por GitHub Pages).
URL: https://rojoaldrette.github.io

## Estructura

- `index.md`: portada con dos caminos, **Research** y **Fun**.
- `_layouts/`: `default` → `research` / `fun` → `paper`, `book`, `movie`.
  El CSS por sección se elige con `page.section` (`assets/css/research.css` o `fun.css`).
- Colecciones (un `.md` por entrada, con página propia; layout y sección vienen de `defaults` en `_config.yml`):
  - `_papers/` → `/research/papers/<archivo>/`. Front matter: `title, authors, year, date, url_source, tags, rating, summary`.
  - `_books/` → `title, author, year, date, rating`.
  - `_movies/` → `title, director, year, date, rating`.
- Datos (`_data/`):
  - `videos.yml`: lista de videos (`title, url, channel, date_added, tags, review, featured`).
    Se muestra en `fun/videos.md` con JS del lado del cliente (filtros, búsqueda, miniaturas de YouTube).
  - `video_tags.yml` / `paper_tags.yml`: catálogos `tags: [{id, name, parent}]`. `parent` arma la jerarquía.
    Las entradas referencian el `id`; no renombrar ids que ya se usan.
  - `channels.yml`: solo los canales *recomendados* (`name, url, description`).
    Los filtros por canal salen del campo `channel` de cada video.

## Agregar contenido

- **Desde el navegador:** https://rojoaldrette.github.io/admin/ (Sveltia CMS, configurado en `admin/config.yml`).
  Se entra con "Sign In with Token" usando un token fine-grained de GitHub (Contents: read & write en este repo).
  Cada guardado es un commit a `main`; Pages tarda ~1 min en publicar.
- **A mano:** editar los archivos de arriba y hacer push. Si se agrega un campo nuevo, actualizar también `admin/config.yml`.

## Convenciones

- Contenido y UI en español.
- Videos: poner solo los tags más específicos (los padres se infieren).
- Si un tag no existe en el catálogo se muestra su id crudo: agregarlo al catálogo.
- No excluir `admin/` en `_config.yml`.
- El CMS reescribe los YAML que edita: se pierden los comentarios y el formato manual de esos archivos.
