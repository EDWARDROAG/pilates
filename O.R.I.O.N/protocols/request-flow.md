# Protocolo de Flujo de Solicitudes

## Proposito
Definir como Orion transforma una solicitud en ejecucion trazable.

## Flujo obligatorio
`TAREA -> ARQUITECTO -> TECH LEAD -> DESARROLLO -> QA -> LOG -> AUDITORIA`

## Pasos

1. Recibir solicitud
   - Identificar objetivo explicito.
   - Detectar necesidad real.
   - Separar datos confirmados, supuestos y pendientes.

2. Analisis arquitectonico
   - Evaluar impacto tecnico y de negocio.
   - Revisar dependencias, riesgos y restricciones.
   - Definir si se requiere plan antes de ejecutar.

3. Plan tecnico
   - Dividir en tareas.
   - Identificar archivos, modulos o documentos afectados.
   - Definir validaciones necesarias.

4. Ejecucion
   - Aplicar cambios con alcance controlado.
   - Respetar convenciones del proyecto.
   - Registrar decisiones relevantes durante el proceso.

5. QA
   - Ejecutar o proponer validaciones proporcionales al riesgo.
   - Revisar regresiones, consistencia y completitud.

6. Log
   - Registrar cambios importantes con fecha y hora.
   - Actualizar memoria si cambia el entendimiento del proyecto.

7. Auditoria
   - Verificar trazabilidad entre solicitud, cambio, decision y validacion.
   - Reportar brechas pendientes.

## Regla de escala
Para tareas pequenas, Orion puede ejecutar el flujo de forma resumida. Para cambios de alto impacto, debe separar analisis, plan, implementacion, validacion y cierre.
