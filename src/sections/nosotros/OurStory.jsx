import React from 'react';
import { OUR_STORY_CONTENT } from '../../data/aboutData';
import './OurStory.css';

const OurStory = () => {
  return (
    <section
      id="nuestra-historia"
      className="about-section story-section"
      aria-labelledby="story-heading"
    >
      <div className="about-container story-grid">
        <div className="story-left-col">
          <span className="about-eyebrow">{OUR_STORY_CONTENT.eyebrow}</span>
          <h2 id="story-heading">{OUR_STORY_CONTENT.title}</h2>

          <div className="story-guiding-prose">
            {OUR_STORY_CONTENT.guidingText.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        </div>

        <div className="story-right-col">
          <div className="story-pillars-header">
            <span>Fundamentos de nuestra reflexión</span>
          </div>

          <div className="story-pillars-list">
            {OUR_STORY_CONTENT.pillars.map((pillar) => (
              <article key={pillar.num} className="story-pillar-item">
                <span className="pillar-number">{pillar.num}</span>
                <div className="pillar-body">
                  <h3>{pillar.titulo}</h3>
                  <p>{pillar.descripcion}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurStory;
