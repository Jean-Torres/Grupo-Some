import React from 'react';
import { MapPin, Info } from 'lucide-react';
import { TERRITORIAL_VISION_CONTENT } from '../../data/aboutData';
import './TerritorialVision.css';

const TerritorialVision = () => {
  const { eyebrow, title, paragraphs, disclaimer, dimensions } =
    TERRITORIAL_VISION_CONTENT;

  return (
    <section
      className="about-section territorial-section"
      aria-labelledby="territorial-heading"
    >
      <div className="about-container">
        <div className="territorial-intro">
          <div className="territorial-location-pill">
            <MapPin size={15} />
            <span>Zaragoza, Antioquia, Colombia</span>
          </div>
          <span className="about-eyebrow">{eyebrow}</span>
          <h2 id="territorial-heading">{title}</h2>
          <div className="territorial-paragraphs">
            {paragraphs.map((text, idx) => (
              <p key={idx}>{text}</p>
            ))}
          </div>
        </div>

        <div className="territorial-gallery-grid">
          {dimensions.map((dim) => (
            <article key={dim.id} className="territorial-card">
              <div className="territorial-img-wrap">
                <img src={dim.imageUrl} alt={dim.imageAlt} loading="lazy" />
              </div>
              <div className="territorial-card-body">
                <h3>{dim.titulo}</h3>
                <p>{dim.descripcion}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="territorial-note" role="note">
          <Info size={17} />
          <span>{disclaimer}</span>
        </div>
      </div>
    </section>
  );
};

export default TerritorialVision;
