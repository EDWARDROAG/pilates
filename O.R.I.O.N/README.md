# O.R.I.O.N

## Proposito
Sistema portable de coordinacion de agentes para entender, planificar, ejecutar, validar y documentar cambios en cualquier proyecto.

## Como iniciar
Usar el comando:

`Orion, ingresa a la carpeta O.R.I.O.N y lee Orion Start.`

## Estructura

```txt
O.R.I.O.N/
├── Orion Start.md
├── orion.md
├── README.md
├── agents/
├── protocols/
├── templates/
└── project/
```

## Carpetas

- `agents/`: agentes especializados, decisiones y logs.
- `protocols/`: reglas de operacion, respuesta, trazabilidad y documentacion.
- `templates/`: plantillas para HU, ADR, QA, riesgos, cambios y cierre.
- `project/`: memoria y contexto especifico del proyecto.

## Uso en otro proyecto
Copiar la carpeta `O.R.I.O.N/` completa al nuevo proyecto y actualizar:
- `O.R.I.O.N/project/context.md`
- `O.R.I.O.N/project/business-rules.md`
- `O.R.I.O.N/project/architecture.md`
- `O.R.I.O.N/project/memory.md`
- `O.R.I.O.N/project/rules.md`

## Regla principal
La fuente de verdad operativa de Orion vive dentro de `O.R.I.O.N/`.
