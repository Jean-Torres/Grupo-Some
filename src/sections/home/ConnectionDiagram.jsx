import { Building2, HeartHandshake, Users } from '../../components/icons';
import './ConnectionDiagram.css';

// Posiciones en % dentro del cuadrado del diagrama.
const nodes = [
  { id: 'empresas', icon: Building2, label: 'Empresas', note: 'Generan recursos', x: 50, y: 13 },
  { id: 'trabajadores', icon: Users, label: 'Trabajadores', note: 'Participan y crecen', x: 18, y: 78 },
  { id: 'comunidad', icon: HeartHandshake, label: 'Comunidad', note: 'Se beneficia del desarrollo', x: 82, y: 78 },
];

const hub = { x: 50, y: 56 };

export default function ConnectionDiagram() {
  return (
    <figure className="diagram">
      <div className="diagram__stage">
        <svg className="diagram__lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {/* Triángulo exterior */}
          <polygon
            className="diagram__ring"
            points={nodes.map((n) => `${n.x},${n.y}`).join(' ')}
            vectorEffect="non-scaling-stroke"
          />
          {/* Conexiones al centro */}
          {nodes.map((n) => (
            <line
              key={n.id}
              className="diagram__spoke"
              x1={hub.x}
              y1={hub.y}
              x2={n.x}
              y2={n.y}
              vectorEffect="non-scaling-stroke"
            />
          ))}
        </svg>

        <div className="diagram__hub" style={{ left: `${hub.x}%`, top: `${hub.y}%` }}>
          <span>SOME</span>
        </div>

        {nodes.map(({ id, icon: Icon, label, note, x, y }) => (
          <div key={id} className={`diagram__node diagram__node--${id}`} style={{ left: `${x}%`, top: `${y}%` }}>
            <span className="diagram__icon">
              <Icon size={26} aria-hidden="true" />
            </span>
            <span className="diagram__label">{label}</span>
            <span className="diagram__note">{note}</span>
          </div>
        ))}
      </div>
      <figcaption className="sr-only">
        Diagrama: Grupo SOME conecta a las empresas, los trabajadores y la comunidad.
      </figcaption>
    </figure>
  );
}
