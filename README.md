# 202300448-api-cancion-ayd1

API REST que muestra el nombre de su autor junto con el nombre de su cancion favorita.

**Hoja de Trabajo 1** — 0283 Analisis y Diseno de Sistemas 1
Escuela de Vacaciones Diciembre 2026 — Universidad San Carlos de Guatemala

- **Autor:** Pablo Roberto Garcia Sanun
- **Carnet:** 202300448
- **Lenguaje:** Node.js (Express)

## Ejecucion local

```bash
npm install
npm start
```

Luego abrir <http://localhost:3000>

## Versiones

- **v1.0.0** — Muestra la cancion favorita: *Mia de Victor Mendivil y Gabito Ballesteros*
- **v1.0.1** — Hotfix: reemplaza la cancion por el album favorito: *No Hay Angeles Aqui de Victor Mendivil*

## Flujo de ramas (GitFlow)

```
main -> develop -> feature/api-cancion-favorita -> develop
        develop -> release/1.0.0 -> main + develop (tag v1.0.0)
        main -> hotfix/reemplazar-cancion-por-album -> main + develop (tag v1.0.1)
```
