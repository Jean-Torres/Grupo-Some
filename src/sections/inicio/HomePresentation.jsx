import React from 'react';
import { Building2, Users, HeartHandshake } from 'lucide-react';
import { HOME_PRESENTATION_DATA } from '../../data/homeData';
import './HomePresentation.css';

const CONNECTION_ICONS = {
  Building2,
  Users,
  HeartHandshake,
};

const HomePresentation = () => {
  return (
    <section className="home-section home-pres-section" aria-labelledby="pres-heading">
      <div className="home-container home-pres-grid">
        <div className="home-pres-copy">
          <span className="home-eyebrow">{HOME_PRESENTATION_DATA.eyebrow}</span>
          <h2 id="pres-heading">{HOME_PRESENTATION_DATA.title}</h2>
          <div className="home-pres-paragraphs">
            {HOME_PRESENTATION_DATA.paragraphs.map((text, idx) => (
              <p key={idx}>{text}</p>
            ))}
          </div>
        </div>

        <div
          className="home-connection-diagram"
          aria-label="Conexión entre empresas, trabajadores y comunidad"
        >
          <div className="connection-center-badge">
            <span>Sistema Articulado</span>
            <strong>GRUPO SOME</strong>
          </div>

          <div className="connection-items-list">
            {HOME_PRESENTATION_DATA.connections.map((item) => {
              const IconComponent = CONNECTION_ICONS[item.icon] || Building2;
              return (
                <div key={item.id} className="connection-node">
                  <div className="connection-node-icon">
                    <IconComponent size={20} />
                  </div>
                  <div>
                    <h3>{item.titulo}</h3>
                    <p>{item.descripcion}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomePresentation;
