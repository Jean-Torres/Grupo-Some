import {
  Building2,
  Cpu,
  Egg,
  Handshake,
  HeartHandshake,
  MapPinned,
  Wheat,
} from "../components/icons";

export const siteInfo = {
  name: "Grupo SOME",
  tagline: "Orden, esperanza y desarrollo",
  description:
    "Iniciativa de organización y desarrollo empresarial que crea y coordina empresas para financiar proyectos empresariales y sociales. Zaragoza, Antioquia, es nuestro primer territorio de desarrollo.",
};

export const navItems = [
  { label: "Inicio", href: "/" },
  { label: "Estructura", href: "/estructura" },
  { label: "Proyectos", href: "/proyectos" },
  { label: "Finanzas", href: "/finanzas" },
  { label: "Nosotros", href: "/nosotros" },
];

export const pillars = [
  {
    icon: Building2,
    title: "Desarrollo empresarial",
    text: "Creación y fortalecimiento de empresas productivas.",
  },
  {
    icon: Handshake,
    title: "Cooperación",
    text: "Participación, colaboración y generación de oportunidades.",
  },
  {
    icon: HeartHandshake,
    title: "Bienestar colectivo",
    text: "Reinversión y contribución al desarrollo social.",
  },
];

export const projects = [
  {
    icon: Egg,
    title: "Producción avícola",
    text: "Una línea productiva pensada para operar con orden y aportar a la sostenibilidad económica del grupo.",
    image: "images/projects/avicola.svg",
    href: "/proyectos/?instituto-tecnologia-innovacion",
  },
  {
    icon: Wheat,
    title: "Agroindustria",
    text: "Transformar la producción del campo en empresas organizadas, capaces de generar valor y recursos para nuevos proyectos.",
    image: "images/projects/agroindustria.svg",
    href: "/proyectos/agroindustria",
  },
  {
    icon: Cpu,
    title: "Tecnología e innovación",
    text: "Herramientas y conocimiento para que las empresas del grupo trabajen mejor y abran nuevas posibilidades.",
    image: "images/projects/tecnologia.svg",
    href: "/proyectos/tecnologia-e-innovacion",
  },
  {
    icon: MapPinned,
    title: "Desarrollo territorial",
    text: "Proyectos que fortalecen la vida económica y social de Zaragoza, Antioquia, nuestro primer territorio.",
    image: "images/projects/territorio.svg",
    href: "/proyectos/desarrollo-territorial",
  },
];

// Datos de contacto y redes: dejar el valor vacío ('') hasta tenerlo.
// Mientras esté vacío, el footer muestra "Por completar".
export const contact = [
  { id: "email", label: "Correo", value: "", href: "" },
  { id: "phone", label: "Teléfono", value: "", href: "" },
  {
    id: "location",
    label: "Territorio",
    value: "Zaragoza, Antioquia",
    href: "",
  },
];

export const socials = [
  {
    id: "facebook",
    label: "Facebook",
    url: "https://www.facebook.com/profile.php?id=61595405213480",
  },
  {
    id: "tiktok",
    label: "Tiktok",
    url: "https://www.tiktok.com/@some40749?_r=1&_t=ZS-9C2ruKO3IYf",
  },
  // { id: "linkedin", label: "LinkedIn", url: "" },
];
