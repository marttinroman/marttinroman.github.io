# Guía Rápida: Publicar un Post Diario o Proyecto

Tanto el **Blog** como **Proyectos** funcionan **sin paso de build** y son 100% compatibles con:

- Apertura local directa (`file:///.../index.html`)
- Servidor local (`python3 -m http.server 8080`)
- Despliegue estático en GitHub Pages (`.nojekyll`)

## Agregar un post diario al Blog

1. Abre `data/blog-data.js`.
2. Añade un nuevo objeto al inicio de `window.BLOG_DATA`:
   - `slug`: identificador único en kebab-case (usado en `blog/post.html?slug=...`)
   - `date`: formato `YYYY-MM-DD`
   - `category`: `'engineering'`, `'ai'`, `'robotics'` o `'computer-vision'`
   - `tags`: arreglo corto de etiquetas
   - `readTime`: p. ej. `'3 min'`
   - `title`: `{ en: '...', es: '...' }`
   - `summary`: `{ en: '...', es: '...' }` _(visible en la tarjeta de listado)_
   - `body`: `{ en: 'Markdown...', es: 'Markdown...' }` _(visible solo al abrir el post)_

## Agregar un proyecto

Sigue exactamente el mismo proceso en `data/projects-data.js` usando:

- `category`: `'independent'` (propios/open-source) o `'enterprise'` (empresariales)
- `organization` y `role` en `{ en, es }`
- `repoUrl` / `demoUrl` (opcionales)
- `publicSummaryBadge`: `true` si muestra la etiqueta de resumen público / revisión NDA
