# Protocolo de Estandares Documentales

## Proposito
Mantener documentacion clara, versionable y util para equipos tecnicos y de negocio.

## Reglas generales

- Un archivo por concepto cuando sea razonable.
- Nombres claros y consistentes.
- Registrar fecha y hora en decisiones y cambios.
- Mantener una sola fuente de verdad por tema.
- Diferenciar hechos, supuestos y pendientes.
- Evitar documentacion decorativa que no ayude a decidir, ejecutar o auditar.

## Cabeceras JS/TS
Si el proyecto lo exige, todo archivo JS/TS nuevo o modificado debe incluir:
- nombre del archivo,
- ubicacion,
- version,
- ultima actualizacion con formato `YYYY-MM-DD HH:MM`.

## Logs de depuracion
Los `console` de depuracion deben marcarse con `// @strip` cuando aplique.

## Diagramas
- Mermaid para flujos, procesos y secuencias simples.
- Diagramas como codigo para arquitectura tecnica e infraestructura.
- Evitar imagenes manuales sin fuente editable.
