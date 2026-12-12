// Todo el contenido del sitio vive aquí. Se migró desde dryconing.cl (12 dic 2026).
// Lo marcado con PENDIENTE no estaba en el sitio actual: completar antes de publicar.

const WP = 'https://dryconing.cl/wp-content/uploads';

export const empresa = {
  nombre: 'Dryconing',
  razonSocial: 'Dryconing S.A.', // así aparece en el diseño (PDF); el sitio actual dice Socreyco. PENDIENTE confirmar
  desde: 2010,
  emailVentas: 'ventas@dryconing.cl', // destino del formulario de cotización
  // El formulario se envía por FormSubmit (sin cuenta). El primer envío manda un correo de activación a ventas@ que hay que confirmar una vez.
  formEndpoint: 'https://formsubmit.co/ajax/ventas@dryconing.cl',
  emailContacto: 'contacto@dryconing.cl',
  telefono: '+56 2 2205 0348',
  telefonoHref: '+56222050348',
  whatsapp: '+56 9 4028 5652', // del diseño (PDF)
  whatsappHref: '56940285652',
  oficina: { titulo: 'Oficina comercial', linea1: 'Av. Los Leones 1727, Of. 201', linea2: 'Providencia, Santiago' },
  fabrica: { titulo: 'Fábrica', linea1: 'El Olivar 2834', linea2: 'La Pintana, Santiago' },
  mapa: 'https://www.google.com/maps/search/?api=1&query=Av.+Los+Leones+1727+Providencia+Santiago',
  mapaFabrica: 'https://www.google.com/maps/search/?api=1&query=El+Olivar+2834+La+Pintana+Santiago',
  mapaEmbed: 'https://www.google.com/maps?q=Av.+Los+Leones+1727,+Providencia,+Santiago,+Chile&z=16&output=embed',
  mapaFabricaEmbed: 'https://www.google.com/maps?q=El+Olivar+2834,+La+Pintana,+Santiago,+Chile&z=16&output=embed',
  linkedin: '', // PENDIENTE: URL de la página de empresa en LinkedIn
  gtm: '', // PENDIENTE: ID de Google Tag Manager (GTM-XXXX) para medir campañas SEM y conversiones
};

// Orden fijo de las tres líneas en todo el sitio: 01 Tabiques desmontables, 02 Paneles SIP, 03 Módulos.
export const nav = [
  { href: '/tabiques-premo/', label: 'Tabiques desmontables' },
  { href: '/paneles-sip/', label: 'Paneles SIP' },
  { href: '/modulos-tipo-contenedor/', label: 'Módulos' },
  { href: '/obras/', label: 'Obras' },
  { href: '/nosotros/', label: 'Nosotros' },
];

// Para SEM: cada línea tiene su página de aterrizaje y su valor en ?linea= (rellena el formulario).
export const lineasInfo = [
  {
    id: 'premo', num: '01', nombre: 'Tabiques desmontables', corto: 'Tabiques desmontables',
    href: '/tabiques-premo/', img: '/img/primacy/santo-domingo-2.jpg',
    para: 'Para oficinas, salud y edificios públicos',
    resumen: 'Tabiques desmontables vidriados y opacos de 113 mm, con perfiles ocultos y hasta 50 dB (Rw) de aislación acústica. Suministro e instalación.',
    puntos: ['Hasta 50 dB (Rw)', 'Vidrio sin marcos', 'Desmontable'],
  },
  {
    id: 'sip', num: '02', nombre: 'Paneles SIP', corto: 'Paneles SIP',
    href: '/paneles-sip/', img: '/img/sip/sip-estructura.jpg',
    para: 'Para casas, colegios y edificación',
    resumen: 'Construcción en seco con paneles de OSB y núcleo de EPS para muros, cielos y pisos. Sistema certificado por IDIEM e inscrito en MINVU y SERVIU.',
    puntos: ['Certificado IDIEM', 'Fuego F-15 a F-60', 'Aislación térmica'],
  },
  {
    id: 'modulos', num: '03', nombre: 'Módulos tipo contenedor', corto: 'Módulos',
    href: '/modulos-tipo-contenedor/', img: '/img/modulos/hero.jpg',
    para: 'Para faenas, accesos y espacios temporales',
    resumen: 'Oficinas, baños, salas y casetas fabricadas nuevas en La Pintana, con la estética de un contenedor. Se entregan terminadas y se trasladan en camión pluma.',
    puntos: ['A tu medida', 'Llave en mano', 'Trasladable'],
  },
];

// Lo común a las tres líneas (todo sale del sitio actual y del PDF).
export const porque = [
  ['Fábrica propia', 'Fabricamos los módulos en nuestro taller de El Olivar 2834, La Pintana.'],
  ['Desde 2010', 'Más de una década construyendo en seco para empresas, instituciones y familias.'],
  ['Equipo técnico', 'Arquitectos y constructores estudian cada propuesta, con partidas y detalles.'],
  ['Suministro e instalación', 'Coordinamos fabricación, despacho y montaje en obra con un solo equipo.'],
];

// SEO: textos de cada página (título ≤ 60 caracteres, descripción ≤ 155).
export const seo = {
  inicio: {
    title: 'Dryconing | Construcción en seco: módulos, SIP y tabiques desmontables',
    description: 'Módulos tipo contenedor, paneles SIP y tabiques desmontables en Santiago y regiones. Fabricamos e instalamos. Cotiza por WhatsApp.',
  },
  modulos: {
    title: 'Módulos tipo contenedor a medida en Santiago',
    description: 'Oficinas modulares, baños, casetas de acceso y salas tipo contenedor, fabricadas nuevas en La Pintana. Entrega terminada y traslado en camión pluma.',
  },
  sip: {
    title: 'Paneles SIP en Chile: construcción en seco',
    description: 'Construcción con paneles SIP (OSB + EPS) certificados por IDIEM, inscritos en MINVU y SERVIU. Casas, colegios y faenas. Resistencia al fuego F-15 a F-60.',
  },
  premo: {
    title: 'Tabiques desmontables vidriados y opacos para oficinas',
    description: 'Tabiques desmontables de vidrio y opacos para oficinas: 113 mm, perfiles ocultos y hasta 50 dB (Rw). Suministro e instalación en Santiago y regiones.',
  },
  obras: {
    title: 'Obras de construcción en seco en Chile',
    description: 'Obras de Dryconing: oficinas Abertis, OHLA y OICON, Hospital Las Higueras, PDI, Edificio Consistorial de Santo Domingo, UNAB y casas con paneles SIP.',
  },
  nosotros: {
    title: 'Empresa de construcción en seco desde 2010',
    description: 'Dryconing construye en seco desde 2010: módulos tipo contenedor, paneles SIP y tabiques desmontables. Oficina en Providencia y fábrica en La Pintana, Santiago.',
  },
  contacto: {
    title: 'Contacto y cotización',
    description: 'Cotiza módulos tipo contenedor, paneles SIP o tabiques desmontables. WhatsApp +56 9 4028 5652, oficina +56 2 2205 0348, ventas@dryconing.cl.',
  },
};

// Solo la línea Primacy (pedido de Victorio, 12 dic 2026).
// Fuentes: dryconing.cl/tabiques-premo y ficha PRIMACY de Premosa en ArchiExpo, leídas el 12 dic 2026.
export const primacy = {
  id: 'primacy',
  nombre: 'Tabiques desmontables',
  resumen: 'Tabique desmontable para oficinas con perfiles, soleras y zócalos ocultos. Paños de vidrio limpios, sin marcos a la vista, y buena aislación acústica entre recintos.',
  datos: [
    ['Sistema', 'Tabiques desmontables Premo, línea Primacy 113'],
    ['Espesor', '113 mm (también en 90 mm)'],
    ['Aislación acústica', 'hasta 50 dB (Rw) en panel ciego'],
    ['Aislante', 'lana de roca de 70 mm'],
    ['Vidrio', 'simple de 5+5 a 8+8 mm o doble de 5+5 a 6+6 mm'],
    ['Perfiles', 'aluminio extruido con pintura en polvo'],
    ['Altura', 'hasta 6.000 mm'],
    ['Norma', 'UNE 41955'],
  ],
  paneles: [
    ['Ciego, vidrio o mixto', 'Combina paneles opacos, decorativos de 19 mm y vidriados en un mismo muro.'],
    ['Puertas integradas', 'Batientes o correderas, ciegas, de vidrio o mixtas, enrasadas por ambas caras.'],
    ['Persianas entre vidrios', 'Venecianas integradas en el doble vidrio, como opción.'],
    ['Juntas limpias', 'Uniones de vidrio con policarbonato transparente y esquinas a tope.'],
  ],
  ficha: { file: '/descargas/premo-primacy-113-ficha-tecnica.pdf' },
  catalogo: { file: '/descargas/premo-catalogo-2021.pdf', remote: `${WP}/2025/05/CATALOGO-PREMO-2021.pdf` },
  dwg: { file: '/descargas/premo-primacy-113-90.dwg', remote: `${WP}/2025/05/PRIMACY-113-y-90.dwg` },
  video: 'https://vimeo.com/69685979',
};
export const premo = [primacy]; // el script de assets descarga sus archivos


export const sip = {
  resumen: 'Sistema de construcción en seco con paneles de dos placas OSB y núcleo de poliestireno expandido (EPS). Sirve para muros, cielos y pisos en viviendas, oficinas e instalaciones de faena.',
  certificaciones: [
    ['IDIEM', 'Sistema certificado'],
    ['MINVU y SERVIU', 'Inscrito para obra pública y privada'],
    ['Térmica', 'Certificación MINVU por zona climática'],
  ],
  fuego: [['F-15', 'Cielos'], ['F-30', 'Muros aislados'], ['F-60', 'Muros adosados']],
  ventajas: [
    ['Aislación térmica', 'El núcleo de EPS mantiene la temperatura interior estable.'],
    ['Comportamiento sísmico', 'La elasticidad de la madera responde bien a los movimientos.'],
    ['Montaje rápido', 'Paneles industrializados que se unen en seco, con menos desperdicio en obra.'],
    ['Terminaciones libres', 'Admite revestimientos interiores y exteriores a elección.'],
  ],
  complementos: ['Vigas I-Joist', 'Tableros de piso', 'Paneles con terminación exterior', 'Membranas de vapor', 'Tratamiento antitermitas y antihongos'],
  dwg: { file: '/descargas/sip-detalles-tipo.dwg', remote: `${WP}/2025/05/Detalles-tipo-Sip.dwg` },
  // El sitio actual enlaza como "catálogo SIP" una ficha de Premo Primacy (error). PENDIENTE: catálogo SIP real.
};

const thumb = (u) => u.replace(/-360x230(\.\w+)$/, '$1');
const o = (slug, nombre, linea, lugar, region, anio, src) => ({
  slug, nombre, linea, lugar, region, anio,
  img: `/img/obras/${slug}.jpg`,
  remote: [thumb(`${WP}/${src}`), `${WP}/${src}`],
});

export const obras = [
  o('hospital-las-higueras', 'Hospital Las Higueras', 'premo', 'Talcahuano', 'Región del Biobío', '2020', '2025/05/hospital-las-higueras-1-1-360x230.jpg'),
  o('campus-unab-bellavista', 'Campus Creativo UNAB Bellavista', 'sip', 'Recoleta', 'Región Metropolitana', '', '2025/05/dryconing-campus-20-360x230.jpg'),
  o('pdi-laboratorio', 'PDI Laboratorio de Criminalística', 'premo', 'Pudahuel', 'Región Metropolitana', '2021', '2025/05/pdi-1-360x230.jpg'),
  o('casa-lago-colico', 'Casa Lago Collico', 'sip', 'Lago Collico', 'Región de La Araucanía', '', '2021/04/2-Casa-Lago-Colico-CWA-360x230.jpg'),
  o('edificio-consistorial-santo-domingo', 'Edificio Consistorial de Santo Domingo', 'premo', 'Santo Domingo', 'Región de Valparaíso', '2021–2022', '2025/06/Edificio-Consistorial-360x230.jpg'),
  o('instalacion-de-faena', 'Instalación de faena', 'sip', 'Varias comunas', 'Región Metropolitana', '', '2025/06/dryconing-faena-ferrovial-smart-panel-360x230.jpg'),
  o('ohla', 'Oficinas OHLA', 'premo', 'Las Condes', 'Región Metropolitana', '2019', '2025/06/IMG_20190622_170427-scaled-360x230.jpg'),
  o('casa-zapallar', 'Casa Zapallar', 'sip', 'Zapallar', 'Región de Valparaíso', '', '2025/06/dryconing-masfernandez-7-360x230.jpg'),
  o('abertis', 'Oficinas Abertis', 'premo', 'Las Condes', 'Región Metropolitana', '2015', '2025/06/dryconing-premo-of-abertis-3-360x230.jpg'),
  o('casa-page-preece', 'Casa Page Preece', 'sip', 'Lo Barnechea', 'Región Metropolitana', '', '2020/07/PAGE-PREECE-360x230.jpg'),
  o('oicon', 'Oficinas OICON', 'premo', 'Providencia', 'Región Metropolitana', '2014', '2025/06/dryconing-oficinas-oicon-2-360x230.jpg'),
  o('casa-vitacura', 'Casa Vitacura', 'sip', 'Vitacura', 'Región Metropolitana', '', '2025/06/dryconing-casa-vitacura-360x230.jpg'),
  o('unab-vina', 'UNAB Viña del Mar', 'premo', 'Viña del Mar', 'Región de Valparaíso', '2012–2013', '2020/05/dryconing-unab-360x230.jpg'),
  o('casa-lathrop', 'Casa Lathrop', 'sip', 'Aguas Claras, Zapallar', 'Región de Valparaíso', '', '2020/05/Casa-Lathrop-2-360x230.jpg'),
  o('casa-brisas-santo-domingo', 'Casa Brisas de Santo Domingo', 'sip', 'Brisas de Santo Domingo', 'Región de Valparaíso', '', '2020/05/dryconing-brisas-05-360x230.jpg'),
];

// Caso destacado SIP pedido por Victorio (12 dic 2026). Datos de la ficha en ArchDaily; sin fotos propias todavía.
export const casoOrigami = {
  nombre: 'Casa Origami',
  texto: 'Casa de vacaciones en Zapallar, publicada en ArchDaily. Dryconing la construyó con paneles SIP: un sistema prefabricado que permitió levantar sus volúmenes de techos plegados con rapidez y buena aislación.',
  datos: [
    ['Ubicación', 'Zapallar, Región de Valparaíso'],
    ['Año', '2018'],
    ['Superficie', '182 m²'],
    ['Arquitectura', 'Mas Fernández Arquitectos + OR Arquitectos'],
    ['Construcción', 'Dryconing'],
  ],
  enlace: 'https://www.archdaily.com/es/927933/casa-origami-mas-fernandez-arquitectos-plus-or-arquitectos',
};

export const lineas = { premo: 'Tabiques desmontables', sip: 'Paneles SIP' };

// Módulos tipo contenedor: textos y fotos del diseño que envió Victorio (PDF, 12 dic 2026).
export const modulos = {
  intro: 'No reciclamos contenedores marítimos. Cada módulo se fabrica desde cero en nuestro taller, con estructura de acero y paneles aislantes que lo hacen una unidad habitable, y conserva el diseño industrial del contenedor: marco de color, esquineros y puertas de doble hoja.',
  puntos: [
    'Medidas y distribución a pedido.',
    'Entrega terminada: electricidad, iluminación LED, ventanas con persiana y reja, y aire acondicionado.',
    'Se traslada en camión pluma y se instala en poco tiempo.',
    'Se puede apilar o unir con otros módulos.',
  ],
  ventajas: [
    ['bolt', 'Rapidez', 'Se instala en horas.'],
    ['temp', 'Aislación térmica', 'Confortable en invierno y verano.'],
    ['ruler', 'A tu medida', 'Medidas y distribución a pedido.'],
    ['shield', 'Sin óxido', 'Material nuevo y acero pintado.'],
    ['truck', 'Trasladable', 'Se reutiliza en tu próxima obra.'],
    ['key', 'Llave en mano', 'Con luz, enchufes y clima.'],
  ],
  usos: [
    ['Oficinas de faena', '/img/modulos/uso-oficinas.jpg'],
    ['Baños y camarines', '/img/modulos/uso-banos.jpg'],
    ['Control de acceso', '/img/modulos/uso-acceso.jpg'],
    ['Salas y comedores', '/img/modulos/uso-salas.jpg'],
    ['Casetas y módulos apilados', '/img/modulos/uso-casetas.jpg'],
  ],
  pasos: [
    ['Cotización', 'Nos cuentas el uso, la medida y el lugar. Te respondemos con una propuesta.'],
    ['Fabricación', 'Armamos el módulo completo en nuestro taller de La Pintana.'],
    ['Traslado', 'Lo llevamos en camión pluma hasta tu terreno.'],
    ['Instalación', 'Lo nivelamos, lo conectamos y te lo entregamos listo para usar.'],
  ],
  // Fotos reales: instalación de faena (dryconing.cl/obras/instalacion-de-faena)
  enObra: [
    ['/img/modulos/faena-oficinas-exterior.jpg', 'Módulos de oficina en una instalación de faena'],
    ['/img/modulos/faena-oficinas-acceso.jpg', 'Acceso a un módulo de oficinas'],
    ['/img/modulos/faena-comedor.jpg', 'Comedor de faena equipado'],
    ['/img/modulos/faena-pasillo-oficinas.jpg', 'Pasillo interior de módulos de oficina'],
    ['/img/modulos/faena-pasillo-obra.jpg', 'Interior de módulos en construcción'],
    ['/img/modulos/faena-montaje.jpg', 'Montaje de módulos con paneles SIP'],
  ],
  galeria: [
    ['/img/modulos/galeria-1.jpg', 'Módulo tipo contenedor terminado'],
    ['/img/modulos/galeria-2.jpg', 'Módulo tipo contenedor en terreno'],
    ['/img/modulos/galeria-3.jpg', 'Módulo tipo contenedor en el taller'],
  ],
};

// Las respuestas usan solo lo que dicen el diseño (PDF) y dryconing.cl.
export const preguntasModulos = [
  ['¿Es un contenedor marítimo reciclado?', 'No. Cada módulo se fabrica nuevo en nuestro taller de La Pintana, con estructura de acero y paneles aislantes, lo que garantiza una unidad habitable. Tiene la estética de un contenedor, sin óxido ni abolladuras.'],
  ['¿Qué incluye un módulo terminado?', 'Se entrega con electricidad, iluminación LED, ventanas con persiana y reja, y aire acondicionado.'],
  ['¿Puedo pedir otra medida o distribución?', 'Sí. Las medidas y la distribución se definen a pedido, según el uso que le vas a dar.'],
  ['¿Cómo se traslada e instala?', 'Lo llevamos en camión pluma hasta tu terreno, lo nivelamos, lo conectamos y te lo entregamos listo para usar.'],
  ['¿Se pueden unir o apilar varios módulos?', 'Sí. Los módulos se pueden unir entre sí o apilar.'],
];

export const preguntasSip = [
  ['¿Qué es un panel SIP?', 'Es un panel estructural de dos placas OSB con núcleo de poliestireno expandido (EPS). Se usa para muros, cielos y pisos, y se monta en seco.'],
  ['¿Los paneles SIP están certificados?', 'Sí. El sistema está certificado por IDIEM, inscrito en MINVU y SERVIU para obra pública y privada, y tiene certificación térmica MINVU por zona climática.'],
  ['¿Qué resistencia al fuego tienen?', 'F-15 en cielos, F-30 en muros aislados y F-60 en muros adosados.'],
  ['¿Qué se puede construir con paneles SIP?', 'Viviendas, oficinas, edificios educacionales e instalaciones de faena. Algunas obras nuestras son Casa Origami, Casa Lago Collico, Casa Zapallar y el Campus Creativo UNAB Bellavista.'],
  ['¿Qué complementos suministran?', 'Vigas I-Joist, tableros de piso, paneles con terminación exterior, membranas de vapor y tratamiento antitermitas y antihongos.'],
];

export const preguntasPrimacy = [
  ['¿Qué tabique desmontable instalan?', 'Es un tabique desmontable para oficinas, de 113 mm (también en 90 mm), con perfiles, soleras y zócalos ocultos.'],
  ['¿Cuánto aísla del ruido?', 'Hasta 50 dB (Rw), con lana de roca de 70 mm.'],
  ['¿Qué vidrios admite?', 'Vidrio simple de 5+5 a 8+8 mm o doble de 5+5 a 6+6 mm, y persianas venecianas integradas entre vidrios como opción.'],
  ['¿Se pueden integrar puertas?', 'Sí. Puertas batientes o correderas, ciegas, de vidrio o mixtas, enrasadas por ambas caras.'],
  ['¿Tienen detalles para arquitectos?', 'Sí. Puedes descargar el catálogo y los detalles DWG del tabique desmontable de 113 y 90 mm en esta página.'],
];

export const preguntasInicio = [
  ['¿Qué hace Dryconing?', 'Construimos en seco con tres líneas: módulos tipo contenedor fabricados a medida, paneles SIP para edificación y tabiques desmontables.'],
  ['¿Dónde está su fábrica?', 'Nuestra fábrica está en El Olivar 2834, La Pintana, y la oficina comercial en Av. Los Leones 1727, Of. 201, Providencia.'],
  ['¿Trabajan fuera de Santiago?', 'Sí. Además de la Región Metropolitana, hemos construido obras en las regiones de Valparaíso, del Biobío y de La Araucanía. Cuéntanos dónde está tu proyecto y lo conversamos.'],
  ['¿Cómo pido una cotización?', 'Escríbenos por WhatsApp al +56 9 4028 5652 o usa el formulario. Puedes enviarnos planos, bases de licitación o un requerimiento simple.'],
  ['¿Es un contenedor marítimo reciclado?', 'No. Cada módulo se fabrica nuevo en nuestro taller de La Pintana, con estructura de acero y paneles aislantes, lo que garantiza una unidad habitable.'],
];
export const preguntas = preguntasInicio;


export const sectores = [
  ['Oficinas corporativas', 'Abertis, OHLA, OICON'],
  ['Salud', 'Hospital Las Higueras, quirófanos Sanilux'],
  ['Sector público', 'PDI, Edificio Consistorial de Santo Domingo'],
  ['Educación', 'UNAB Viña del Mar, Campus Creativo UNAB'],
  ['Vivienda y faena', 'Casas en SIP e instalaciones de faena'],
];

export const equipo = [
  ['Verónica San Martín', 'Gerente general', 'Ingeniera comercial'],
  ['Lilian San Martín', 'Directora adjunta', 'Abogada'],
  ['Pablo Deocares', 'Gerente general', 'Arquitecto'],
  ['Jaime Catril', 'Estudio de propuestas', 'Constructor'],
  ['Cristhofer Zuleta', 'Estudio de propuestas', 'Arquitecto'],
  ['Carlos Plata', 'Profesional de obra', 'Constructor'],
  ['Victorio Ortega', 'Subgerente de Ventas', ''],
  // PENDIENTE: cargos por confirmar con Victorio.
  ['Aaron Contretas', 'Cargo por confirmar', ''],
  ['Batian Baeza', 'Cargo por confirmar', ''],
  ['Nicolas Pino Bravo', 'Cargo por confirmar', ''],
  ['Paula Videla', 'Cargo por confirmar', ''],
];

export const pasos = [
  ['Envíanos tu proyecto', 'Planos, bases de licitación o un requerimiento simple.'],
  ['Estudio de propuesta', 'Nuestro equipo de arquitectos y constructores define la solución.'],
  ['Cotización técnica', 'Con partidas, especificaciones y detalles constructivos.'],
  ['Suministro e instalación', 'Coordinamos fabricación, despacho y montaje en obra.'],
];

// Archivos que el script de assets descarga desde el sitio actual.
export const extras = [
  { file: '/img/logo-dryconing.png', remote: [`${WP}/2020/04/logo-dryconing.png`] },
  { file: '/img/logo-footer.png', remote: [`${WP}/2020/04/logo-footer.png`] },
  { file: '/img/nosotros.png', remote: [`${WP}/2020/05/HERO-NOSOTROS.png`] },
  { file: '/img/premo-premium.jpg', remote: [`${WP}/2025/05/socreyco-Premium-545x468.jpg`] },
  { file: '/img/premo-tm.jpg', remote: [`${WP}/2025/05/TM-premo-2-545x468.jpg`] },
  { file: '/img/sip-obra.jpg', remote: [`${WP}/2025/05/20160126_105916.jpg`] },
  { file: '/img/sip-campus.jpg', remote: [`${WP}/2021/04/3-dryconing-campus-6-1024x683.jpg`] },
];

// Fotos reales tomadas de dryconing.cl (12 dic 2026). Todas son obras de Dryconing.
export const fotosSip = [
  ['/img/sip/sip-estructura.jpg', 'Muros y entrepiso de paneles SIP levantados en obra'],
  ['/img/sip/campus-montaje.jpg', 'Montaje de paneles SIP de techumbre, Campus Creativo UNAB Bellavista'],
  ['/img/sip/vivienda-sip.jpg', 'Vivienda de paneles SIP en terminaciones'],
  ['/img/sip/casa-lago-colico.jpg', 'Casa Lago Collico, construida con paneles SIP'],
  ['/img/sip/casa-lathrop.jpg', 'Casa Lathrop, Aguas Claras, Zapallar'],
  ['/img/sip/casa-zapallar.jpg', 'Casa Zapallar, construida con paneles SIP'],
  ['/img/sip/faena.jpg', 'Instalación de faena con paneles SIP'],
];

export const fotosPrimacy = {
  obra: 'Edificio Consistorial de Santo Domingo',
  lugar: 'Santo Domingo, Región de Valparaíso',
  anio: '2021–2022',
  datos: [['1.722 m²', 'de tabiques desmontables opacos y vidriados'], ['196', 'puertas opacas y vidriadas'], ['113 mm', 'espesor del tabique desmontable']],
  fotos: [
    ['/img/primacy/santo-domingo-1.jpg', 'Pasillo con tabiques desmontables vidriados, Edificio Consistorial de Santo Domingo'],
    ['/img/primacy/santo-domingo-2.jpg', 'Tabiques desmontables vidriados con puertas opacas'],
    ['/img/primacy/santo-domingo-3.jpg', 'Puerta de vidrio y tabiques desmontables'],
  ],
};
