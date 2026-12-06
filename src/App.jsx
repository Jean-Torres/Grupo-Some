import { useEffect } from "react";
import { Router, isActivePath, useRouter } from "./router/Router";
import { navItems } from "./data/site";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Home from "./pages/Home";
import Inicio from "./pages/Inicio";
import Estructura from "./pages/Estucture";
import ComingSoon from "./pages/ComingSoon";
import ProjectsPage from "./pages/ProjectsPage";
import ProjectDetails from "./pages/ProjectsDetail";
import FinancePage from "./pages/FinancePage";
import AboutPage from "./pages/AboutPage";

// Al crear una página nueva, agregarla aquí (o migrar a react-router).
const pages = {
  "/": Inicio,
  "/estructura": Estructura,
  "/proyectos": ProjectsPage,
  "/finanzas": FinancePage,
  "/nosotros": AboutPage,
};

function Pages() {
  const { path } = useRouter();
  let Page = pages[path];

  const projectMatch = path.match(/^\/proyectos\/([^/]+)$/);

  if (projectMatch) {
    Page = ProjectDetails;
  }

  // Título de la sección para las páginas provisionales
  const section = navItems.find(
    (item) => item.href !== "/" && isActivePath(item.href, path),
  );
  const pageTitle = section ? section.label : "Página no encontrada";

  useEffect(() => {
    document.title =
      path === "/" ? "Grupo SOME | SOME" : `${pageTitle} | Grupo SOME`;
  }, [path, pageTitle]);

  return Page ? <Page /> : <ComingSoon title={pageTitle} />;
}

export default function App() {
  return (
    <Router>
      <a className="skip-link" href="#contenido">
        Saltar al contenido
      </a>
      <Navbar />
      <main id="contenido">
        <Pages />
      </main>
      <Footer />
    </Router>
  );
}
