export const PROJECT_SECTORS = [
  "Todos",
  "Agroindustria",
  "Agricultura",
  "Tecnología",
  "Desarrollo social",
  "Industria",
];

export const PROJECT_STATUSES = [
  "Todos",
  "En planificación",
  "En desarrollo",
  "En ejecución",
  "En operación",
  "Finalizado",
];

export const STATUS_CONFIG = {
  "En planificación": {
    badgeClass: "status-planificacion",
    dotColor: "#d97706",
    note: "Estado de referencia editable — pendiente de validación técnica e institucional.",
  },
  "En desarrollo": {
    badgeClass: "status-desarrollo",
    dotColor: "#2563eb",
    note: "Estado de referencia editable — fase de estructuración en revisión.",
  },
  "En ejecución": {
    badgeClass: "status-ejecucion",
    dotColor: "#c8102e",
    note: "Estado de referencia editable — sujeto a confirmación operativa.",
  },
  "En operación": {
    badgeClass: "status-operacion",
    dotColor: "#059669",
    note: "Estado de referencia editable — sujeto a verificación institucional.",
  },
  Finalizado: {
    badgeClass: "status-finalizado",
    dotColor: "#475569",
    note: "Estado de referencia editable — cierre pendiente de validación.",
  },
};

export const PROJECTS_DATA = [
  {
    id: "avicultura-zungu",
    slug: "avicultura-zungu",
    nombre: "Avicultura Zungu",
    sector: "Agroindustria",
    estado: "En planificación",
    esEjemploEditable: true,
    territorio: "Zaragoza, Antioquia, Colombia",
    imagenPrincipal:
      "https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?auto=format&fit=crop&w=1200&q=80",
    galeria: [
      {
        url: "https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?auto=format&fit=crop&w=1200&q=80",
        caption:
          "Referencia visual — Producción avícola organizada (imagen ilustrativa)",
      },
      {
        url: "https://images.unsplash.com/photo-1500595046743-cd271d694d30?auto=format&fit=crop&w=1200&q=80",
        caption:
          "Referencia visual — Desarrollo rural y agroindustria (imagen ilustrativa)",
      },
    ],
    descripcionBreve:
      "Iniciativa de producción avícola orientada al desarrollo de una actividad productiva organizada, escalable y capaz de generar oportunidades económicas.",
    presentacion:
      "Avicultura Zungu es una iniciativa formulada dentro de la visión sectorial de Grupo SOME para estructurar una unidad productiva avícola organizada en Zaragoza, Antioquia. Esta ficha corresponde a una iniciativa en proceso de estructuración y no representa una empresa constituida ni ejecutada hasta su validación formal.",
    justificacion:
      "El fortalecimiento de la producción local de alimentos y proteínas representa una oportunidad estratégica para dinamizar la economía territorial, reducir dependencias externas y sentar bases para procesos agroindustriales escalables.",
    objetivos: [
      "Desarrollar una unidad productiva avícola con posibilidades de crecimiento e industrialización.",
      "Establecer procesos operativos organizados, eficientes y sostenibles en el territorio.",
      "Generar oportunidades económicas y laborales para la comunidad local conforme avance su validación.",
    ],
    descripcionGeneral:
      "El proyecto contempla el diseño técnico, operativo y organizacional de una unidad avícola capaz de integrarse progresivamente a cadenas de abastecimiento y transformación agroindustrial, bajo criterios de sostenibilidad y control de calidad.",
    impactoEsperado:
      "Contribuir al fortalecimiento de la seguridad alimentaria regional, dinamizar la actividad económica en Zaragoza, Antioquia y aportar recursos futuros al sistema de reinversión de Grupo SOME. (Datos cuantitativos pendientes de validación).",
    relacionGrupoSome:
      "Articulada bajo el área sectorial Agrofit (unidad dependiente de Grupo SOME), siguiendo los lineamientos estratégicos, de transparencia y sostenibilidad definidos por el núcleo central.",
  },
  {
    id: "agroindustria-produccion-agricola",
    slug: "agroindustria-produccion-agricola",
    nombre: "Agroindustria y producción agrícola",
    sector: "Agricultura",
    estado: "En planificación",
    esEjemploEditable: true,
    territorio: "Zaragoza, Antioquia, Colombia",
    imagenPrincipal:
      "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=1200&q=80",
    galeria: [
      {
        url: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=1200&q=80",
        caption:
          "Referencia visual — Producción agrícola territorial (imagen ilustrativa)",
      },
      {
        url: "https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&w=1200&q=80",
        caption:
          "Referencia visual — Agregación de valor agroindustrial (imagen ilustrativa)",
      },
    ],
    descripcionBreve:
      "Desarrollo de iniciativas agrícolas y agroindustriales orientadas al aprovechamiento de las capacidades productivas del territorio y a la generación de valor agregado.",
    presentacion:
      "Esta línea de proyecto agrupa iniciativas agrícolas y agroindustriales diseñadas para potenciar la vocación productiva del territorio de Zaragoza, Antioquia, articulando producción primaria con procesos de transformación. Iniciativa en fase de formulación sujeta a validación.",
    justificacion:
      "La producción agrícola sin transformación limita la captura de valor en el territorio. Integrar prácticas agrícolas organizadas con capacidades agroindustriales permite estabilizar la producción y ampliar el alcance económico de las unidades productivas.",
    objetivos: [
      "Aprovechar de forma responsable y planificada las capacidades agrícolas del territorio.",
      "Incorporar procesos de transformación que generen valor agregado.",
      "Articular cadenas productivas sostenibles que fortalezcan la economía local.",
    ],
    descripcionGeneral:
      "Consiste en la identificación, estructuración y desarrollo gradual de cultivos y procesos de transformación agroindustrial adaptados a las condiciones del territorio, priorizando la eficiencia operativa y la cooperación entre unidades.",
    impactoEsperado:
      "Diversificar la base económica local, promover prácticas productivas sostenibles y generar nuevas oportunidades de participación laboral y empresarial. (Alcance específico pendiente de validación técnica).",
    relacionGrupoSome:
      "Coordinada a través del área Agrofit bajo la dirección estratégica de Grupo SOME, como pilar del sector primario y su transición hacia la agroindustria.",
  },
  {
    id: "instituto-tecnologia-innovacion",
    slug: "instituto-tecnologia-innovacion",
    nombre: "Instituto de Tecnología e Innovación",
    sector: "Tecnología",
    estado: "En desarrollo",
    esEjemploEditable: true,
    territorio: "Zaragoza, Antioquia, Colombia",
    imagenPrincipal:
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80",
    galeria: [
      {
        url: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80",
        caption:
          "Referencia visual — Investigación y desarrollo tecnológico (imagen ilustrativa)",
      },
      {
        url: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80",
        caption:
          "Referencia visual — Innovación aplicada a sectores productivos (imagen ilustrativa)",
      },
    ],
    descripcionBreve:
      "Iniciativa orientada a impulsar el conocimiento, la investigación, el desarrollo tecnológico y la formación de capacidades para crear soluciones aplicables a diferentes sectores.",
    presentacion:
      "El Instituto de Tecnología e Innovación es una iniciativa concebida como el componente de conocimiento e investigación aplicada dentro del ecosistema de Grupo SOME. Se encuentra en etapa de diseño conceptual y validación institucional.",
    justificacion:
      "El crecimiento empresarial sostenible requiere capacidades propias de investigación, adopción tecnológica y formación técnica que permitan resolver retos reales de la agricultura, la industria y los servicios en el territorio.",
    objetivos: [
      "Impulsar la investigación aplicada y el desarrollo tecnológico adaptado a las necesidades territoriales.",
      "Promover la formación de capacidades técnicas y de innovación en trabajadores y colaboradores.",
      "Diseñar soluciones tecnológicas transferibles a las distintas empresas y sectores del sistema.",
    ],
    descripcionGeneral:
      "Espacio articulador de conocimiento, experimentación y desarrollo técnico enfocado en optimizar procesos productivos, mejorar la gestión operativa e impulsar la innovación en las unidades empresariales vinculadas a Grupo SOME.",
    impactoEsperado:
      "Elevar el nivel técnico y la capacidad de innovación del territorio, conectando el conocimiento con la productividad real de las empresas. (Cronograma e infraestructura pendientes de validación).",
    relacionGrupoSome:
      "Funciona como brazo transversal de conocimiento e innovación articulado directamente con la dirección estratégica de Grupo SOME para apoyar a todas las áreas sectoriales.",
  },
  {
    id: "desarrollo-territorial",
    slug: "desarrollo-territorial",
    nombre: "Desarrollo territorial",
    sector: "Desarrollo social",
    estado: "En planificación",
    esEjemploEditable: true,
    territorio: "Zaragoza, Antioquia, Colombia",
    imagenPrincipal:
      "https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?auto=format&fit=crop&w=1200&q=80",
    galeria: [
      {
        url: "https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?auto=format&fit=crop&w=1200&q=80",
        caption:
          "Referencia visual — Articulación comunitaria y territorial (imagen ilustrativa)",
      },
      {
        url: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80",
        caption:
          "Referencia visual — Infraestructura y desarrollo colectivo (imagen ilustrativa)",
      },
    ],
    descripcionBreve:
      "Iniciativas enfocadas en contribuir al desarrollo de las comunidades mediante proyectos productivos, infraestructura y generación de oportunidades.",
    presentacion:
      "Línea de iniciativas orientadas a vincular el crecimiento empresarial con el bienestar colectivo de las comunidades en Zaragoza, Antioquia, mediante proyectos productivos, infraestructura y fortalecimiento social. Sujeta a validación comunitaria e institucional.",
    justificacion:
      "Para Grupo SOME, el desarrollo empresarial adquiere pleno sentido cuando se traduce en mejores condiciones de vida, infraestructura funcional y oportunidades reales para las comunidades donde operan las iniciativas.",
    objetivos: [
      "Contribuir al bienestar colectivo mediante iniciativas productivas con enfoque comunitario.",
      "Apoyar el desarrollo de infraestructura básica y productiva en el territorio.",
      "Ampliar el acceso a oportunidades de participación, formación y trabajo digno.",
    ],
    descripcionGeneral:
      "Conjunto de programas y proyectos sociales y de infraestructura comunitaria financiados progresivamente a partir de los recursos generados por el sistema empresarial interconectado.",
    impactoEsperado:
      "Fortalecer el tejido social y las condiciones estructurales de Zaragoza, Antioquia, consolidando un círculo virtuoso entre empresa y comunidad. (Líneas de acción específicas pendientes de validación).",
    relacionGrupoSome:
      "Materializa el propósito social de Grupo SOME: reinvertir los recursos generados por las unidades productivas en proyectos que impulsen el bienestar colectivo.",
  },
];

export const STRATEGIC_SECTORS = [
  {
    id: "primario",
    nivel: "Sector Primario",
    titulo: "Agricultura y Recursos Naturales",
    descripcion:
      "Aprovechamiento responsable de la tierra, producción agrícola y pecuaria como base de abastecimiento y materias primas territoriales.",
    rolSistema:
      "Provee insumos fundamentales y activa el potencial productivo rural.",
  },
  {
    id: "secundario",
    nivel: "Sector Secundario",
    titulo: "Industria y Agroindustria",
    descripcion:
      "Transformación productiva, manufactura y procesos de agregación de valor que fortalecen la capacidad económica y técnica.",
    rolSistema:
      "Transforma materias primas en bienes de mayor valor y escala operativa.",
  },
  {
    id: "terciario",
    nivel: "Sector Terciario",
    titulo: "Servicios, Logística y Comercio",
    descripcion:
      "Distribución, comercialización, soporte operativo y servicios esenciales que conectan la producción con los mercados y comunidades.",
    rolSistema:
      "Asegura la circulación, sostenibilidad comercial y atención territorial.",
  },
  {
    id: "cuaternario",
    nivel: "Sector Cuaternario",
    titulo: "Conocimiento, Tecnología e Innovación",
    descripcion:
      "Investigación aplicada, desarrollo tecnológico, formación de talento y mejora continua transversal a toda la organización.",
    rolSistema:
      "Impulsa la eficiencia, la innovación y la evolución de todos los sectores.",
  },
];
