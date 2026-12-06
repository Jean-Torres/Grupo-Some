import React from 'react';
import {
  Heart,
  Users,
  ShieldCheck,
  Eye,
  Lightbulb,
  Sprout,
  HandHeart,
} from 'lucide-react';
import { PRINCIPLES_LIST } from '../../data/aboutData';
import './PrinciplesSection.css';

const PRINCIPLE_ICONS = {
  Heart,
  Users,
  ShieldCheck,
  Eye,
  Lightbulb,
  Sprout,
  HandHeart,
};

const PrinciplesSection = () => {
  return (
    <section
      className="about-section principles-section"
      aria-labelledby="principles-heading"
    >
      <div className="about-container">
        <div className="about-header-centered">
          <span className="about-eyebrow">Valores Institucionales</span>
          <h2 id="principles-heading">
            Los principios que orientan nuestro camino.
          </h2>
        </div>

        <div className="principles-cards-grid">
          {PRINCIPLES_LIST.map((item) => {
            const IconComponent = PRINCIPLE_ICONS[item.icono] || Heart;
            return (
              <article key={item.id} className="principle-card">
                <div className="principle-icon">
                  <IconComponent size={22} />
                </div>
                <h3>{item.titulo}</h3>
                <p>{item.descripcion}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default PrinciplesSection;
