# PILATES - Proyecto independiente

## Memoria para la IA (Cursor)

Cada asociado incluye por defecto:

- `docs/memory.md` — contexto del proyecto (léelo con `@docs/memory.md`).
- `docs/lessons.md` — lecciones y reglas tras errores o preferencias.

En el monorepo: regla `.cursor/rules/associates-cursor-memory.mdc`.

## Estructura
- frontend/: sitio público del asociado
- backend/: API propia del asociado

## Backend rápido
1. Copiar `.env.example` a `.env`
2. Ejecutar `npm install`
3. Ejecutar `npm run dev`

## Docker rápido
1. En `backend/` crear `.env` desde `.env.example`
2. Ejecutar `docker compose up -d --build`
3. Probar `GET /api/health`
