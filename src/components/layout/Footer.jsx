import { Link } from "../../router/Router";
import { contact, navItems, siteInfo, socials } from "../../data/site";
import { ArrowUpRight, Mail, MapPin, Phone } from "../icons";
import Logo from "../ui/Logo";
import "./Footer.css";

const contactIcons = { email: Mail, phone: Phone, location: MapPin };

function ContactItem({ id, label, value, href }) {
  const Icon = contactIcons[id];
  return (
    <li className="footer__contact-item">
      <Icon size={18} aria-hidden="true" />
      <span className="sr-only">{label}: </span>
      {value ? (
        href ? (
          <a href={href}>{value}</a>
        ) : (
          <span>{value}</span>
        )
      ) : (
        <span className="footer__placeholder">Por completar</span>
      )}
    </li>
  );
}

function SocialItem({ label, url }) {
  if (!url) {
    return (
      <li>
        <span className="footer__social is-pending" title="Por completar">
          {label}
        </span>
      </li>
    );
  }
  return (
    <li>
      <a
        className="footer__social"
        href={url}
        target="_blank"
        rel="noopener noreferrer"
      >
        {label}
        <ArrowUpRight size={15} aria-hidden="true" />
      </a>
    </li>
  );
}

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <Logo tone="dark" />
          <p className="footer__description">{siteInfo.description}</p>
        </div>

        <nav className="footer__col" aria-label="Navegación del pie de página">
          <h2 className="footer__title">Navegación</h2>
          <ul className="footer__links">
            {navItems.map(({ label, href }) => (
              <li key={href}>
                <Link to={href}>{label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="footer__col">
          <h2 className="footer__title">Contacto</h2>
          <ul className="footer__contact">
            {contact.map((item) => (
              <ContactItem key={item.id} {...item} />
            ))}
          </ul>
        </div>

        <div className="footer__col">
          <h2 className="footer__title">Redes sociales</h2>
          <ul className="footer__socials">
            {socials.map((item) => (
              <SocialItem key={item.id} label={item.label} url={item.url} />
            ))}
          </ul>
        </div>
      </div>

      <div className="footer__bar">
        <div className="container footer__bar-inner">
          <p>
            © {new Date().getFullYear()} {siteInfo.name}. Jeanky
          </p>
          <p className="footer__motto">{siteInfo.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
