import React from 'react';
import { HOME_VISION_DATA } from '../../data/homeData';
import './HomeVision.css';

const HomeVision = () => {
  return (
    <section className="home-vision-section" aria-labelledby="home-vision-heading">
      <div className="home-container home-vision-grid">
        <div className="home-vision-copy">
          <span className="home-eyebrow home-eyebrow-light">
            {HOME_VISION_DATA.eyebrow}
          </span>
          <h2 id="home-vision-heading">{HOME_VISION_DATA.quote}</h2>
          <p>{HOME_VISION_DATA.description}</p>
        </div>

        <div className="home-vision-media">
          <img
            src={HOME_VISION_DATA.imageUrl}
            alt={HOME_VISION_DATA.imageAlt}
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
};

export default HomeVision;
