import { useEffect } from 'react';
import { Router, isActivePath, useRouter } from './router/Router';
import { navItems } from './data/site';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import ComingSoon from './pages/ComingSoon';

// Al crear una página nueva, agregarla aquí (o migrar a react-router).
const pages = {
  '/': Home,
};

function Pages() {
  const { path } = useRouter();
  const Page = pages[path];

  // Título de la sección para las páginas provisionales
  const section = navItems.find((item) => item.href !== '/' && isActivePath(item.href, path));
  const pageTitle = section ? section.label : 'Página no encontrada';

  useEffect(() => {
    document.title = path === '/' ? 'Grupo SOME | Construimos empresas. Impulsamos el desarrollo.' : `${pageTitle} | Grupo SOME`;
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
