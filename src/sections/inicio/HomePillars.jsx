import React from 'react';
import { Briefcase, Network, ShieldCheck } from 'lucide-react';
import { HOME_PILLARS_DATA } from '../../data/homeData';
import './HomePillars.css';

const PILLAR_ICONS = {
  Briefcase,
  Network,
  ShieldCheck,
};

const HomePillars = () => {
  return (
    <section className="home-section home-pillars-section" aria-labelledby="pillars-heading">
      <div className="home-container">
        <div className="home-header-center">
          <span className="home-eyebrow">Bases de Nuestro Modelo</span>
          <h2 id="pillars-heading">Pilares fundamentales</h2>
        </div>

        <div className="home-pillars-grid">
          {HOME_PILLARS_DATA.map((pillar) => {
            const IconComponent = PILLAR_ICONS[pillar.icon] || Briefcase;
            return (
              <article key={pillar.id} className="home-pillar-card">
                <div className="home-pillar-icon">
                  <IconComponent size={24} />
                </div>
                <h3>{pillar.titulo}</h3>
                <p>{pillar.descripcion}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HomePillars;
