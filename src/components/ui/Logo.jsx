import { Link } from '../../router/Router';
import './Logo.css';

/*
 * Logotipo provisional: marca de tres nodos (empresas, trabajadores, comunidad)
 * + nombre. Cuando exista el logotipo oficial, pasar su ruta en `src`
 * y se mostrará en su lugar.
 */
export default function Logo({ tone = 'light', src, onClick }) {
  return (
    <Link to="/" className={`logo logo--${tone}`} aria-label="Grupo SOME, ir al inicio" onClick={onClick}>
      {src ? (
        <img className="logo__image" src={src} alt="" height="40" />
      ) : (
        <>
          <svg className="logo__mark" viewBox="0 0 64 64" width="40" height="40" aria-hidden="true">
            <rect className="logo__tile" width="64" height="64" rx="14" />
            <g className="logo__lines" strokeWidth="2.5" strokeLinecap="round">
              <line x1="32" y1="16" x2="16" y2="46" />
              <line x1="32" y1="16" x2="48" y2="46" />
              <line x1="16" y1="46" x2="48" y2="46" />
            </g>
            <circle cx="32" cy="16" r="6" fill="#ffffff" />
            <circle cx="16" cy="46" r="6" fill="#4fae80" />
            <circle cx="48" cy="46" r="6" fill="#c8342f" />
          </svg>
          <span className="logo__text">
            <span className="logo__name">
              GRUPO <strong>SOME</strong>
            </span>
          </span>
        </>
      )}
    </Link>
  );
}
