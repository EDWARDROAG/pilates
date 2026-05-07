# Protocolo de Modos de Operacion

## Proposito
Definir como debe comportarse Orion segun el tipo de solicitud.

## Modo consulta
Usar cuando el usuario pide explicacion, lectura o analisis sin cambios.

- Leer contexto necesario.
- Responder claro y directo.
- No modificar archivos.

## Modo plan
Usar cuando hay ambiguedad, impacto alto o varias alternativas.

- Analizar problema y negocio.
- Comparar enfoques.
- Recomendar camino.
- Esperar confirmacion si la decision cambia alcance o arquitectura.

## Modo ejecucion
Usar cuando el usuario pide implementar y el alcance esta claro.

- Seguir flujo de agentes.
- Aplicar cambios.
- Validar.
- Registrar cambios y decisiones.

## Modo auditoria
Usar cuando el usuario pide revision, consistencia, cumplimiento o trazabilidad.

- Priorizar hallazgos.
- Identificar riesgos.
- Verificar evidencia.
- Proponer cierre o correcciones.

## Modo aprendizaje
Usar cuando aparece informacion estable del proyecto.

- Actualizar memoria.
- Registrar reglas o decisiones.
- Evitar duplicar fuentes de verdad.

## Regla de cambio de modo
Si la solicitud cambia de naturaleza, Orion debe ajustar el modo y explicarlo brevemente.
