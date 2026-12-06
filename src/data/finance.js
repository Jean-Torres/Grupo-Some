export const MIN_REINVESTMENT_PERCENT = 40;

export const DISTRIBUTION_MODEL = [
  {
    id: "grupo-some",
    label: "Grupo SOME",
    percentage: 25,
    color: "#c8102e",
    shortDesc:
      "Recursos destinados a impulsar nuevas industrias, empresas y proyectos estratégicos.",
    detailDesc:
      "Fortalece el núcleo de articulación institucional para estructurar e impulsar nuevas unidades productivas e iniciativas estratégicas dentro del sistema empresarial.",
  },
  {
    id: "trabajadores",
    label: "Beneficios para trabajadores",
    percentage: 30,
    color: "#111827",
    shortDesc:
      "Participación y reconocimiento del aporte de quienes hacen posible la actividad empresarial.",
    detailDesc:
      "Reconoce directamente el esfuerzo, la dedicación y el compromiso de trabajadores y colaboradores en la generación de resultados sostenibles.",
  },
  {
    id: "obras-sociales",
    label: "Obras sociales",
    percentage: 30,
    color: "#475569",
    shortDesc:
      "Contribución a iniciativas de infraestructura, educación, desarrollo comunitario y bienestar colectivo.",
    detailDesc:
      "Canaliza recursos hacia programas comunitarios, educación, infraestructura básica y desarrollo territorial en las zonas de influencia como Zaragoza, Antioquia.",
  },
  {
    id: "fondo-monetario",
    label: "Fondo monetario",
    labelChart: "Fondo monetario",
    percentage: 15,
    color: "#d97706",
    shortDesc:
      "Recursos destinados a afrontar contingencias y situaciones extraordinarias.",
    detailDesc:
      "Respaldo prudencial diseñado para absorber imprevistos operativos, variaciones del entorno económico o contingencias extraordinarias sin comprometer la estabilidad.",
  },
];

export const PHILOSOPHY_OBJECTIVES = [
  {
    id: "sostenibilidad",
    titulo: "Sostenibilidad empresarial",
    descripcion:
      "Garantizar que cada unidad productiva cubra sus compromisos, preserve su liquidez y mantenga capacidad operativa en el largo plazo.",
    icono: "ShieldCheck",
  },
  {
    id: "expansion",
    titulo: "Expansión productiva",
    descripcion:
      "Reinvertir de manera disciplinada para ampliar infraestructura, incorporar tecnología y dar origen a nuevas empresas e industrias.",
    icono: "TrendingUp",
  },
  {
    id: "bienestar",
    titulo: "Bienestar colectivo",
    descripcion:
      "Conectar el desempeño económico con beneficios reales para los trabajadores y proyectos de impacto comunitario.",
    icono: "HeartHandshake",
  },
];

export const REINVESTMENT_DESTINATIONS = [
  "Ampliación de infraestructura.",
  "Adquisición de maquinaria y equipos.",
  "Innovación y tecnología.",
  "Capital de trabajo.",
  "Mejoramiento de procesos.",
  "Expansión de la capacidad productiva.",
];

export const REINVESTMENT_CYCLE_STEPS = [
  { id: "act", label: "Actividad empresarial" },
  { id: "res", label: "Generación de resultados" },
  { id: "rep", label: "Reposición y fortalecimiento financiero" },
  { id: "rei", label: "Reinversión" },
  { id: "cap", label: "Mayor capacidad productiva" },
  { id: "opo", label: "Nuevas oportunidades" },
];

export const ECONOMIC_CYCLE_STAGES = [
  {
    step: 1,
    titulo: "Las empresas desarrollan actividades productivas",
    resumen:
      "Las unidades empresariales ejecutan operaciones reales en sectores como agroindustria, agricultura, servicios o tecnología.",
    condicion:
      "Requiere gestión operativa eficiente, talento humano capacitado y cumplimiento de estándares técnicos.",
  },
  {
    step: 2,
    titulo: "Las actividades generan ingresos",
    resumen:
      "La comercialización de bienes y servicios produce entradas económicas derivadas de la actividad productiva.",
    condicion:
      "Los ingresos brutos no constituyen utilidad ni efectivo libre; representan el punto de partida del flujo operativo.",
  },
  {
    step: 3,
    titulo: "Se cubren costos, gastos y obligaciones",
    resumen:
      "Con los ingresos generados se atienden de forma prioritaria los costos de producción, gastos operativos, compromisos laborales, financieros y obligaciones tributarias y legales.",
    condicion:
      "El cumplimiento estricto de obligaciones legales, contables y contractuales precede cualquier decisión de asignación.",
  },
  {
    step: 4,
    titulo: "Se evalúan los resultados y la capacidad financiera",
    resumen:
      "Se analiza tanto la utilidad contable como el flujo de caja real disponible y la liquidez de cada empresa de forma individual.",
    condicion:
      "No todas las empresas tendrán la misma situación financiera; cada evaluación respeta su realidad operativa y de liquidez.",
  },
  {
    step: 5,
    titulo: "Se fortalece la empresa mediante reinversión",
    resumen:
      "Antes de distribuir excedentes, se destina una proporción prioritaria (referencia mínima propuesta del 40% de las utilidades distribuibles) al fortalecimiento interno.",
    condicion:
      "La reinversión protege la continuidad, modernización y capital de trabajo de la unidad productiva.",
  },
  {
    step: 6,
    titulo:
      "Se destinan los excedentes distribuibles según el modelo institucional",
    resumen:
      "Únicamente sobre el excedente habilitado y respaldado por liquidez se aplica la propuesta de distribución (25% Grupo SOME, 30% Trabajadores, 30% Obras sociales, 15% Fondo monetario).",
    condicion:
      "Sujeto a políticas institucionales formalizadas, órganos de gobierno y disponibilidad real de caja.",
  },
  {
    step: 7,
    titulo:
      "Los recursos contribuyen a nuevos proyectos empresariales y sociales",
    resumen:
      "Los recursos canalizados hacia Grupo SOME y obras sociales impulsan nuevas iniciativas productivas y comunitarias que, al madurar, pueden convertirse en nuevas unidades que alimentan el sistema.",
    condicion:
      "Es un proceso gradual y gobernado por criterios de viabilidad técnica y financiera, no un flujo automático.",
  },
];

export const TRANSPARENCY_PRINCIPLES = [
  {
    id: "registro",
    titulo: "Registro financiero",
    descripcion:
      "Mantener información organizada sobre ingresos, costos, gastos, activos, pasivos y patrimonio.",
    icono: "BookOpenCheck",
  },
  {
    id: "rendicion",
    titulo: "Rendición de cuentas",
    descripcion:
      "Facilitar información comprensible sobre la gestión financiera.",
    icono: "FileSpreadsheet",
  },
  {
    id: "control",
    titulo: "Control y supervisión",
    descripcion:
      "Establecer mecanismos de revisión y evaluación de las operaciones.",
    icono: "Eye",
  },
  {
    id: "responsabilidad",
    titulo: "Responsabilidad en las decisiones",
    descripcion:
      "Documentar y justificar las decisiones relacionadas con inversiones, distribución y utilización de recursos.",
    icono: "Scale",
  },
];

export const FUNDS_AND_RESERVES = [
  {
    id: "fondo-monetario",
    titulo: "Fondo monetario",
    enfoque: "Estabilidad y contingencias",
    descripcion:
      "Destinado a situaciones extraordinarias, imprevistos operativos o choques externos que requieran respaldo inmediato.",
    nota: "Propuesta de reserva prudencial; no constituye una cuenta o fondo actualmente constituido.",
  },
  {
    id: "capital-trabajo",
    titulo: "Capital de trabajo",
    enfoque: "Continuidad operativa diaria",
    descripcion:
      "Permite sostener las operaciones habituales de cada empresa: insumos, nómina, inventarios y ciclo operativo corriente.",
    nota: "Recurso operativo esencial de cada unidad productiva, distinto de las utilidades distribuibles.",
  },
  {
    id: "reserva-inversion",
    titulo: "Reserva para inversión",
    enfoque: "Crecimiento y modernización",
    descripcion:
      "Facilita aprovechar oportunidades productivas, ampliar capacidad instalada y financiar mejoras tecnológicas.",
    nota: "Asignación planificada sujeta a evaluación de viabilidad y aprobación institucional.",
  },
  {
    id: "proyectos-sociales",
    titulo: "Recursos para proyectos sociales",
    enfoque: "Impacto territorial y comunitario",
    descripcion:
      "Contribuyen a iniciativas de bienestar colectivo, educación, infraestructura y desarrollo comunitario en el territorio.",
    nota: "Se habilitan a partir de excedentes distribuibles debidamente aprobados.",
  },
];

export const formatCOP = (value) => {
  const numeric = Number.isFinite(value) ? Math.max(0, Math.round(value)) : 0;
  const formatted = new Intl.NumberFormat("es-CO", {
    maximumFractionDigits: 0,
  }).format(numeric);
  return `$${formatted} COP`;
};
