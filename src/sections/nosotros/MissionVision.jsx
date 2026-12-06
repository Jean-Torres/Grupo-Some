import React from 'react';
import { Target, Compass, Sparkles } from 'lucide-react';
import { MISSION_VISION_CONTENT } from '../../data/aboutData';
import './MissionVision.css';

const MissionVision = () => {
  const { mission, vision } = MISSION_VISION_CONTENT;

  return (
    <section className="about-section mv-section" aria-label="Misión y Visión Institucional">
      <div className="about-container">
        <div className="mv-cards-grid">
          <article className="mv-card mv-mission-card">
            <div className="mv-card-top">
              <span className="mv-icon-box">
                <Target size={22} />
              </span>
              <span className="mv-eyebrow">{mission.eyebrow}</span>
            </div>
            <h2>{mission.title}</h2>
            <p className="mv-statement">{mission.text}</p>
          </article>

          <article className="mv-card mv-vision-card">
            <div className="mv-card-top">
              <span className="mv-icon-box mv-icon-light">
                <Compass size={22} />
              </span>
              <span className="mv-eyebrow mv-eyebrow-light">{vision.eyebrow}</span>
            </div>
            <h2>{vision.title}</h2>
            <p className="mv-statement">{vision.text}</p>
            <div className="mv-aspiration-tag">
              <Sparkles size={15} />
              <span>{vision.aspirationNote}</span>
            </div>
          </article>
        </div>

        <div className="mv-visual-banner">
          <img
            src={vision.imageUrl}
            alt={vision.imageAlt}
            loading="lazy"
          />
          <div className="mv-visual-caption">
            <span>
              Articulación de capacidades industriales, técnicas, agrícolas y humanas para el progreso territorial.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MissionVision;
