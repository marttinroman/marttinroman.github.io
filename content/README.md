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

## Agregar imágenes o videos (opcional)

Cualquier entrada del Blog o de Proyectos acepta el campo opcional `media`:

```js
// 1. Imagen local (Nano Banana optimizada en WebP, ~80-200 KB)
media: {
  type: 'image',
  src: '../docs/img/blog/mi-post.webp',
  alt: { en: 'Image description', es: 'Descripción de la imagen' },
  caption: { en: 'Optional caption', es: 'Pie opcional' },
}

// 2. Video corto en YouTube (público o no listado — recomendado para Veo)
media: {
  type: 'youtube',
  src: 'https://youtu.be/VIDEO_ID',
  poster: '../docs/img/blog/mi-post-thumb.webp', // opcional
  alt: { en: 'Video description', es: 'Descripción del video' },
}

// 3. Video MP4 en GitHub Releases (tag reutilizable p. ej. blog-media)
media: {
  type: 'video',
  src: 'https://github.com/marttinroman/marttinroman.github.io/releases/download/blog-media/mi-post.mp4',
  poster: '../docs/img/blog/mi-post-poster.webp', // opcional
  alt: { en: 'Video description', es: 'Descripción del video' },
}
```

- En el **listado**, solo se muestra la miniatura (y un badge `Video` si aplica) sin cargar iframes pesados.
- En el **detalle**, se renderiza la imagen completa, el `<iframe youtube-nocookie.com>` (con fallback de thumbnail + enlace en `file://`) o el reproductor `<video>` nativo.
- Si una entrada **no** incluye `media`, no se reserva ni renderiza ningún espacio vacío.

## Recrear un post de LinkedIn

LinkedIn bloquea el acceso automatizado directo, así que para recrear un post en el Blog:

1. Copia y pega el texto del post (y la fecha si quieres conservarla).
2. Indica la ruta local de la imagen (Nano Banana) y/o el enlace de YouTube o ruta `.mp4` para GitHub Releases.
3. Opcionalmente comparte la URL original de LinkedIn si deseas añadir un enlace de atribución.
