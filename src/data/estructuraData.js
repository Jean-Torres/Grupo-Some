export const NIVELES_ESTRUCTURA = [
  {
    id: "nivel-1",
    numero: "Nivel 1",
    titulo: "Grupo SOME",
    subtitulo: "Núcleo central de dirección y coordinación",
    descripcion:
      "Eje institucional encargado de articular las diferentes áreas productivas, orientar el crecimiento empresarial y garantizar la coherencia estratégica del sistema en Zaragoza, Antioquia y futuros territorios.",
    responsabilidades: [
      "Dirección estratégica.",
      "Coordinación general.",
      "Articulación entre áreas.",
      "Orientación del crecimiento empresarial.",
      "Seguimiento y evaluación institucional.",
    ],
  },
  {
    id: "nivel-2",
    numero: "Nivel 2",
    titulo: "Áreas o ministerios",
    subtitulo: "Unidades sectoriales de supervisión",
    descripcion:
      "Son unidades organizativas dependientes de Grupo SOME que coordinan y supervisan empresas de sectores económicos específicos.",
    responsabilidades: [
      "Coordinar las empresas de su sector.",
      "Identificar oportunidades de crecimiento.",
      "Proponer nuevos proyectos.",
      "Supervisar el cumplimiento de objetivos.",
      "Presentar informes de gestión.",
    ],
  },
  {
    id: "nivel-3",
    numero: "Nivel 3",
    titulo: "Empresas",
    subtitulo: "Unidades productivas generadoras de valor",
    descripcion:
      "Son las unidades productivas que desarrollan actividades económicas y generan los recursos que permiten el crecimiento del sistema.",
    responsabilidades: [
      "Desarrollar actividades productivas.",
      "Generar ingresos y oportunidades laborales.",
      "Administrar sus operaciones.",
      "Cumplir sus compromisos económicos.",
      "Contribuir al modelo de reinversión.",
    ],
  },
  {
    id: "nivel-4",
    numero: "Nivel 4",
    titulo: "Trabajadores y colaboradores",
    subtitulo: "Base humana y operativa del sistema",
    descripcion:
      "Son parte fundamental del funcionamiento de las empresas. Su participación, trabajo y desarrollo contribuyen a la sostenibilidad del modelo.",
    responsabilidades: [
      "Ejecutar con compromiso las labores productivas y administrativas.",
      "Aportar al fortalecimiento operativo de cada unidad empresarial.",
      "Participar activamente en la cultura de cooperación y desarrollo colectivo.",
    ],
  },
];

export const ORGANIGRAMA_DATA = {
  id: "grupo-some",
  nivel: 1,
  etiquetaNivel: "Núcleo Central",
  nombre: "Grupo SOME",
  esEjemplo: false,
  resumen:
    "Núcleo central de dirección, coordinación y articulación institucional. Define los lineamientos estratégicos y canaliza los recursos hacia nuevas empresas, industrias y proyectos sociales.",
  funciones: [
    "Dirección estratégica y coordinación general",
    "Articulación entre áreas o ministerios",
    "Seguimiento, evaluación institucional y reinversión",
  ],
  children: [
    {
      id: "area-agrofit",
      nivel: 2,
      etiquetaNivel: "Área / Ministerio (Ejemplo ilustrativo)",
      nombre: "Agrofit",
      esEjemplo: true,
      resumen:
        "Área organizativa dependiente de Grupo SOME encargada de coordinar y supervisar las iniciativas y empresas vinculadas al sector agropecuario y agroindustrial.",
      funciones: [
        "Coordinar las empresas del sector agropecuario",
        "Supervisar el cumplimiento de objetivos operativos",
        "Identificar oportunidades y proponer nuevos proyectos",
      ],
      children: [
        {
          id: "emp-avicultura",
          nivel: 3,
          etiquetaNivel: "Empresa (Ejemplo ilustrativo)",
          nombre: "Avicultura Zungu",
          esEjemplo: true,
          resumen:
            "Unidad productiva enfocada en actividad avícola dentro del territorio de desarrollo, operando bajo la supervisión de Agrofit y los lineamientos de Grupo SOME.",
          funciones: [
            "Desarrollar actividades productivas avícolas",
            "Generar ingresos y oportunidades laborales locales",
            "Contribuir al modelo de reinversión institucional",
          ],
          children: [
            {
              id: "colab-avicultura",
              nivel: 4,
              etiquetaNivel: "Base Operativa",
              nombre: "Trabajadores y colaboradores",
              esEjemplo: false,
              resumen:
                "Equipo humano que sostiene la operación diaria, el bienestar productivo y la calidad en la unidad empresarial.",
              funciones: [
                "Operación técnica y productiva",
                "Participación en el desarrollo sostenible de la empresa",
              ],
            },
          ],
        },
        {
          id: "emp-agricola",
          nivel: 3,
          etiquetaNivel: "Empresa (Ejemplo ilustrativo)",
          nombre: "Producción agrícola",
          esEjemplo: true,
          resumen:
            "Unidad orientada al aprovechamiento agrícola responsable para fortalecer la capacidad productiva y el abastecimiento regional.",
          funciones: [
            "Administrar operaciones agrícolas",
            "Cumplir compromisos económicos y operativos",
            "Aportar excedentes para el crecimiento del sistema",
          ],
          children: [
            {
              id: "colab-agricola",
              nivel: 4,
              etiquetaNivel: "Base Operativa",
              nombre: "Trabajadores y colaboradores",
              esEjemplo: false,
              resumen:
                "Talento humano dedicado a las labores de campo, gestión y sostenibilidad productiva.",
              funciones: [
                "Ejecución de procesos agrícolas",
                "Aporte continuo al crecimiento colectivo",
              ],
            },
          ],
        },
        {
          id: "emp-nuevos-agro",
          nivel: 3,
          etiquetaNivel: "Iniciativa en desarrollo (Ejemplo ilustrativo)",
          nombre: "Nuevos proyectos agroindustriales",
          esEjemplo: true,
          resumen:
            "Iniciativas estructuradas desde el área Agrofit para ampliar la transformación productiva y generar nuevas oportunidades en Zaragoza, Antioquia.",
          funciones: [
            "Formulación y validación de nuevas unidades productivas",
            "Articulación de recursos provenientes del sistema empresarial",
          ],
          children: [
            {
              id: "colab-nuevos",
              nivel: 4,
              etiquetaNivel: "Base Operativa",
              nombre: "Trabajadores y colaboradores",
              esEjemplo: false,
              resumen:
                "Futuros equipos técnicos y operativos integrados a medida que se consolidan los proyectos.",
              funciones: ["Implementación y operación de nuevas capacidades"],
            },
          ],
        },
      ],
    },
  ],
};

export const PRINCIPIOS_ORGANIZACIONALES = [
  {
    id: "direccion",
    titulo: "Dirección estratégica",
    descripcion: "Mantener objetivos comunes y una visión de largo plazo.",
    icono: "Compass",
  },
  {
    id: "autonomia",
    titulo: "Autonomía operativa",
    descripcion:
      "Permitir que las empresas administren sus actividades dentro de los lineamientos institucionales.",
    icono: "Sliders",
  },
  {
    id: "cooperacion",
    titulo: "Cooperación",
    descripcion: "Fomentar el apoyo entre empresas y áreas.",
    icono: "Network",
  },
  {
    id: "transparencia",
    titulo: "Transparencia",
    descripcion:
      "Promover información clara, seguimiento y rendición de cuentas.",
    icono: "ShieldCheck",
  },
  {
    id: "participacion",
    titulo: "Participación",
    descripcion: "Reconocer la importancia de trabajadores y colaboradores.",
    icono: "Users",
  },
  {
    id: "sostenibilidad",
    titulo: "Sostenibilidad",
    descripcion:
      "Construir empresas capaces de mantenerse y contribuir al desarrollo de nuevos proyectos.",
    icono: "Sprout",
  },
];
