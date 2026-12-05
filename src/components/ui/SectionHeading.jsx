import Reveal from './Reveal';
import './SectionHeading.css';

// Encabezado de sección: etiqueta + título (+ texto opcional).
export default function SectionHeading({ eyebrow, title, id, children, align = 'left', tone = 'light' }) {
  return (
    <Reveal className={`heading heading--${align} heading--${tone}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="heading__title" id={id}>
        {title}
      </h2>
      {children && <p className="heading__lead">{children}</p>}
    </Reveal>
  );
}
