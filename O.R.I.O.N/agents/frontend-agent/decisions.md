# DECISIONES

## 2026-05-07 08:30 - Landing autocontenida para estudio de Pilates

## Contexto
El usuario solicito transformar una plantilla existente de otro modelo de negocio en una landing para un estudio de Pilates que esta empezando, manteniendo archivo unico HTML/CSS/JS y conservando funcionalidades utiles como navegacion, footer, responsive y CTA.

## Decision
Se convierte `frontend/index.html` en una landing autocontenida para `Pilates Flow Studio`, con CSS y JS embebidos, sin depender de `config.js`, `site-check.js`, `css/styles.css` ni `js/main.js` para esta pagina principal.

## Impacto
- La landing puede copiarse como un unico archivo `.html` y funcionar en navegadores modernos.
- Se conserva navegacion, responsive, footer, FAQ interactivo y boton flotante de WhatsApp.
- Las paginas y assets externos existentes no se eliminan, pero la home ya no depende de ellos.

## Responsable sugerido
Frontend / UI-UX.
