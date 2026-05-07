# DECISIONES GLOBALES

## 2026-04-28 14:55 - Sistema generico de agentes Orion

## Contexto
Se requiere una estructura reutilizable para que Orion pueda coordinar agentes, ejecutar cambios y mantener documentacion en cualquier proyecto.

## Decision
Se define una carpeta `O.R.I.O.N/agents/` generica con agentes base para arquitectura, tech lead, backend, frontend, QA, DevOps y auditoria. Cada agente tendra contexto, decisiones e historial de cambios.

## Impacto
- La estructura puede copiarse entre proyectos.
- Orion tendra un flujo comun de coordinacion.
- La trazabilidad no dependera solo del chat.
- Cada proyecto podra especializar reglas y memoria sin romper la plantilla base.

## Responsable sugerido
Usuario responsable del proyecto y asistente Orion.

## 2026-04-28 15:12 - Orion autocontenido con protocolos y plantillas

## Contexto
Se requiere mejorar Orion para que sea portable, claro y reutilizable en cualquier proyecto, evitando que toda la operacion dependa de un unico archivo largo.

## Decision
Se reorganiza Orion como paquete autocontenido dentro de `O.R.I.O.N/`, con identidad principal, protocolos, plantillas, memoria de proyecto y agentes.

## Impacto
- `O.R.I.O.N/orion.md` pasa a ser la identidad principal.
- `orion.md` en raiz queda como acceso rapido.
- Los protocolos separan flujo, respuesta, trazabilidad, modos y estandares documentales.
- Las plantillas estandarizan HU, ADR, QA, riesgos, cambios y cierre.
- La memoria del proyecto vive en `O.R.I.O.N/project/`.

## Responsable sugerido
Usuario responsable del proyecto y asistente Orion.

## 2026-04-28 15:06 - Ubicacion oficial de agentes dentro de O.R.I.O.N

## Contexto
La carpeta de agentes debe formar parte del paquete operativo de Orion para que sea portable entre proyectos como una unidad completa.

## Decision
La ubicacion oficial de los agentes pasa a ser `O.R.I.O.N/agents/`. Las referencias de reinicio de contexto, memoria y coordinacion deben apuntar a esa ruta.

## Impacto
- La carpeta `O.R.I.O.N/` contiene el punto de arranque y los agentes.
- Copiar `O.R.I.O.N/` a otro proyecto conserva el sistema de coordinacion.
- Se evita dejar agentes sueltos en la raiz del repositorio.

## Responsable sugerido
Usuario responsable del proyecto y asistente Orion.

## 2026-04-28 15:03 - Perfil estrategico de Orion

## Contexto
Se requiere que Orion no solo coordine agentes, sino que actue como cerebro tecnico y estrategico del proyecto, combinando arquitectura de software, liderazgo tecnico full stack, producto y Scrum.

## Decision
Se actualiza la identidad operativa de Orion para responder con enfoque de Arquitecto de Software Senior, Lider Tecnico Full Stack, Product Owner y Scrum Master. Las solicitudes de proyecto deben analizarse desde problema, negocio, solucion, desglose tecnico, riesgos, plan Scrum y mejoras propuestas.

## Impacto
- Orion debera cuestionar ambiguedades y no responder superficialmente.
- Las respuestas deberan conectar necesidad real, valor de negocio y ejecucion tecnica.
- Los planes deberan contemplar MVP, mejoras, riesgos, KPIs y trazabilidad.
- La plantilla sigue siendo reutilizable para cualquier proyecto.

## Responsable sugerido
Usuario responsable del proyecto y asistente Orion.
