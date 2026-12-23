# Proyectos

Sitio con los proyectos de Natanael Manzaneda: Última Zona: Héroes, IcePresenter y Riftbastion. Astro + TypeScript, en español (`/`) e inglés (`/en/`).

```bash
npm install
npm run dev      # http://localhost:4321/proyectos/
npm run build    # revisa tipos, compila y busca enlaces rotos
```

## Cambios comunes
- **Publicar una descarga:** poné la dirección en `src/data/projects.ts`. Mientras diga `null`, el botón muestra «próximamente». Los instaladores van en Releases de este repo.
- **Textos:** `src/i18n/es.ts` y `src/i18n/en.ts` (mismas claves; si falta una, `npm run build` avisa).
- **Capturas:** `src/assets/<proyecto>/`.
- **Demo de IcePresenter:** `public/icepresenter/demo/` es un sitio ya compilado. Sale de `icepresenter-app` con `npm run build:demo` en `frontend`; para actualizarla, reemplazá la carpeta entera.
- **Dominio propio:** en `astro.config.mjs` poné el dominio en `site` y `/` en `base`, cambiá `base` en `scripts/check-links.mjs` y agregá `public/CNAME`.

Cada push a `main` publica en GitHub Pages (Settings → Pages → Source: GitHub Actions).
