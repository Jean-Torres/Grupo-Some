import React from 'react';
import { Factory, Users, Lightbulb, HeartHandshake } from 'lucide-react';
import { WHO_WE_ARE_CONTENT } from '../../data/aboutData';
import './WhoWeAre.css';

const NODE_ICONS = {
  Factory,
  Users,
  Lightbulb,
  HeartHandshake,
};

const WhoWeAre = () => {
  return (
    <section className="about-section who-section" aria-labelledby="who-heading">
      <div className="about-container who-grid">
        <div className="who-narrative">
          <span className="about-eyebrow">{WHO_WE_ARE_CONTENT.eyebrow}</span>
          <h2 id="who-heading">{WHO_WE_ARE_CONTENT.title}</h2>
          <div className="who-paragraphs">
            {WHO_WE_ARE_CONTENT.paragraphs.map((text, index) => (
              <p key={index}>{text}</p>
            ))}
          </div>
        </div>

        <div className="who-ecosystem-panel" aria-label="Conexión entre empresas, trabajadores, conocimiento y comunidad">
          <div className="ecosystem-hub">
            <span className="hub-tag">Núcleo Articulador</span>
            <strong>GRUPO SOME</strong>
            <small>Sistema interconectado de capacidades</small>
          </div>

          <div className="ecosystem-nodes-grid">
            {WHO_WE_ARE_CONTENT.ecosystemNodes.map((node) => {
              const IconComponent = NODE_ICONS[node.icon] || Factory;
              return (
                <article key={node.id} className="ecosystem-node-card">
                  <div className="node-icon-wrap">
                    <IconComponent size={20} />
                  </div>
                  <h3>{node.label}</h3>
                  <p>{node.detail}</p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhoWeAre;
