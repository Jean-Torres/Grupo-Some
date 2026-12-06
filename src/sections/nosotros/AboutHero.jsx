import React from 'react';
import { ArrowDown, Compass } from 'lucide-react';
import { HERO_CONTENT } from '../../data/aboutData';
import './AboutHero.css';

const AboutHero = ({ onExploreStory }) => {
  return (
    <section className="about-hero" aria-labelledby="about-hero-title">
      <div className="about-hero-media" aria-hidden="true">
        <img
          src={HERO_CONTENT.imageUrl}
          alt={HERO_CONTENT.imageAlt}
          className="about-hero-img"
        />
        <div className="about-hero-overlay" />
      </div>

      <div className="about-container about-hero-inner">
        <div className="about-hero-badge">
          <Compass size={15} />
          <span>{HERO_CONTENT.eyebrow}</span>
        </div>

        <h1 id="about-hero-title" className="about-hero-title">
          {HERO_CONTENT.title}
        </h1>

        <p className="about-hero-subtitle">{HERO_CONTENT.subtitle}</p>

        <div className="about-hero-actions">
          <button
            type="button"
            className="about-hero-cta"
            onClick={onExploreStory}
          >
            <span>{HERO_CONTENT.ctaLabel}</span>
            <ArrowDown size={18} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default AboutHero;
