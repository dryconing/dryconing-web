# Sitio web Dryconing (Astro)

Rediseño de dryconing.cl en Astro. El diseño sigue el PDF que envió Victorio (12 dic 2026): amarillo de acento, bandas oscuras, módulos tipo contenedor en el inicio. Ofrece tres soluciones: módulos tipo contenedor, paneles SIP y tabiques Premo (solo la línea Primacy).

## Uso (Mac)

```bash
npm install
npm run assets   # descarga fotos de obras, catálogo Premo y DWG desde el sitio actual a /public
npm run dev      # http://localhost:4321
npm run build    # sitio estático en dist/
```

Las fotos de módulos y el logo ya vienen en `public/img/modulos/` (recortadas del PDF). Sin `npm run assets`, las obras muestran marcadores rayados con su nombre.

## Dónde se edita

- Contenido (empresa, módulos, preguntas, SIP, Primacy, obras, equipo): `src/data/site.js`
- Estilos: `src/styles/global.css`
- Páginas: `src/pages/` · Formulario de cotización: `src/components/Quote.astro`

## Pendientes antes de publicar

- Alturas máximas del tabique Primacy (no están en las fuentes revisadas).
- Fotos de los módulos en mejor resolución: hoy son recortes del PDF.
- Logo oficial en vector.
- Razón social del pie: el PDF dice Dryconing S.A.; el sitio actual dice Socreyco.
- Catálogo SIP real: el sitio actual enlaza una ficha de Premo Primacy por error.
- Años y superficies de las obras SIP.
- Política de privacidad y de cookies (el PDF las enlaza; faltan los textos).
- Formulario: abre WhatsApp con el mensaje listo (o el correo hacia ventas@). Para recibirlo sin abrir apps, conectar un servicio de formularios (requiere cuenta).
- Hosting y DNS: no se ha tocado nada. La URL antigua /obris/ redirige a /obras/.

## Fotos reales (12 dic 2026)

Las fotos de paneles SIP, tabiques Primacy y obras vienen del sitio actual dryconing.cl (obras de Dryconing):

- `public/img/sip/`: obra con muros y entrepiso SIP, montaje en Campus UNAB, vivienda SIP, casas Colico, Lathrop y Zapallar, instalación de faena.
- `public/img/primacy/`: Edificio Consistorial de Santo Domingo (Primacy 113, 1.722 m², 196 puertas, 2021–2022).
- `public/img/obras/`: una foto por obra.

Pendiente: originales en mayor resolución (Dropbox de Dryconing: 02 Premo, 03 SIP, 05 Obras), fotos de primer plano de un panel SIP y de la fábrica, y fotos de Primacy de otras obras.
