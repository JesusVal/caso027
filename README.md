# Caso 027 — Misterios universitarios (mystery_2)

Expediente detectivesco basado en el Sitio A (Google Sites) con el patrón interactivo del Sitio B (`example/`).

- `npm install && npm run dev` — desarrollo · `npm run build` — producción
- Páginas (menú de pestañas, rutas por hash): `#/inicio`, `#/agenda`, `#/oradores`, `#/lugar`
- `src/caso.ts` — todo el contenido textual e imágenes del Sitio A
- `src/pages.tsx` — las 4 páginas · `src/ui.tsx` — chinchetas, clips, sellos, hilos, `FlipQuestion` (giro 3D) y `PairBoard`
- `src/casefile.css` — estilos (papel, folders, post-its, responsive)
