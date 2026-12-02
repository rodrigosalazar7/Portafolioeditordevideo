# Portafolio — Rodrigo Salazar, Editor de Video

Página estática (HTML + CSS + JS), lista para GitHub Pages.

## Agregar o cambiar videos

Abre `videos.js` y pega el link en `url`. Hay tres listas:

- `REELS` — sección principal (verticales). `cliente` crea los filtros.
- `YOUTUBE` — podcasts y videos horizontales.
- `GAMEPLAYS` — hasta abajo.

Acepta links de Instagram, TikTok, YouTube (normal, youtu.be o Shorts), Google Drive (compartido como "Cualquiera con el enlace"), Vimeo o un `.mp4` dentro de `assets/`.
Si `url` está vacío, la tarjeta dice "Próximamente". Para quitar una, borra su bloque `{ ... }`.

## Verla en tu compu

Abre `index.html` con doble clic. (Los videos de Instagram cargan mejor desde un servidor:
`python -m http.server` dentro de la carpeta y abre http://localhost:8000).

## Publicarla en GitHub Pages

1. Crea un repositorio nuevo en GitHub (por ejemplo `portafolio`).
2. Sube todos los archivos de esta carpeta (botón **Add file → Upload files**, o con git).
3. En el repositorio: **Settings → Pages → Branch: `main` / root → Save**.
4. En un par de minutos queda en `https://TU-USUARIO.github.io/portafolio/`.
