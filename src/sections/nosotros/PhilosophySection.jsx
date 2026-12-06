import React from 'react';
import { Heart, Link2, TrendingUp } from 'lucide-react';
import { PHILOSOPHY_TRIAD } from '../../data/aboutData';
import './PhilosophySection.css';

const TRIAD_ICONS = {
  Heart,
  Link2,
  TrendingUp,
};

const PhilosophySection = () => {
  return (
    <section
      className="about-section triad-section"
      aria-labelledby="triad-heading"
    >
      <div className="about-container">
        <div className="triad-header">
          <span className="about-eyebrow triad-eyebrow">
            {PHILOSOPHY_TRIAD.eyebrow}
          </span>
          <h2 id="triad-heading">{PHILOSOPHY_TRIAD.title}</h2>
          <div className="triad-prose">
            {PHILOSOPHY_TRIAD.paragraphs.map((text, idx) => (
              <p key={idx}>{text}</p>
            ))}
          </div>
        </div>

        <div className="triad-connection-wrapper">
          <div className="triad-connector-line" aria-hidden="true" />
          <div className="triad-cards-grid">
            {PHILOSOPHY_TRIAD.concepts.map((concept) => {
              const IconComponent = TRIAD_ICONS[concept.icon] || Heart;
              return (
                <article key={concept.id} className="triad-card">
                  <div className="triad-badge-row">
                    <span className="triad-icon-circle">
                      <IconComponent size={24} />
                    </span>
                    <span className="triad-sub">{concept.subtitulo}</span>
                  </div>
                  <h3>{concept.clave}</h3>
                  <p>{concept.descripcion}</p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PhilosophySection;
