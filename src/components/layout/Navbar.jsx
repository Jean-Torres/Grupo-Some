import { useEffect, useState } from 'react';
import { Link, isActivePath, useRouter } from '../../router/Router';
import { navItems } from '../../data/site';
import { Menu, X } from '../icons';
import Logo from '../ui/Logo';
import './Navbar.css';

export default function Navbar() {
  const { path } = useRouter();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Sombra al hacer scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Cierra el menú móvil al cambiar de página
  useEffect(() => {
    setOpen(false);
  }, [path]);

  // Escape cierra el menú, y se bloquea el scroll del fondo mientras está abierto
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => event.key === 'Escape' && setOpen(false);
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  // Si se agranda la pantalla con el menú abierto, se cierra
  useEffect(() => {
    const query = window.matchMedia('(min-width: 900px)');
    const onChange = (event) => event.matches && setOpen(false);
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);

  return (
    <header className={`navbar ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}>
      <div className="container navbar__inner">
        <Logo />

        <button
          type="button"
          className="navbar__toggle"
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={open}
          aria-controls="menu-principal"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
        </button>

        <nav id="menu-principal" className="navbar__nav" aria-label="Principal">
          <ul className="navbar__list">
            {navItems.map(({ label, href }) => {
              const active = isActivePath(href, path);
              return (
                <li key={href}>
                  <Link
                    to={href}
                    className={`navbar__link ${active ? 'is-active' : ''}`}
                    aria-current={active ? 'page' : undefined}
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
