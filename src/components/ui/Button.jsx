import { Link } from '../../router/Router';
import './Button.css';

// Botón/enlace reutilizable. Variantes: primary | outline-light | outline | ghost.
export default function Button({ to, variant = 'primary', icon: Icon, children, className = '', ...rest }) {
  const classes = `btn btn--${variant} ${className}`.trim();
  const content = (
    <>
      <span>{children}</span>
      {Icon && <Icon className="btn__icon" size={18} aria-hidden="true" />}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {content}
      </Link>
    );
  }
  return (
    <button type="button" className={classes} {...rest}>
      {content}
    </button>
  );
}
