import React from "react";
import { ArrowRight, Layers, FolderKanban } from "lucide-react";
import { HOME_HERO_DATA } from "../../data/homeData";
import "./HomeHero.css";
import { Link } from "../../router/Router";

const HomeHero = () => {
  return (
    <section className="home-hero" aria-labelledby="home-hero-heading">
      <div className="home-hero-bg" aria-hidden="true">
        <img
          src={HOME_HERO_DATA.imageUrl}
          alt={HOME_HERO_DATA.imageAlt}
          className="home-hero-img"
        />
        <div className="home-hero-scrim" />
        <div className="home-hero-accent-line" />
      </div>

      <div className="home-container home-hero-inner some-animate-up">
        <span className="home-hero-eyebrow">{HOME_HERO_DATA.eyebrow}</span>
        <h1 id="home-hero-heading" className="home-hero-title">
          {HOME_HERO_DATA.title}
        </h1>
        <p className="home-hero-subtitle">{HOME_HERO_DATA.subtitle}</p>

        <div className="home-hero-actions">
          <Link to={HOME_HERO_DATA.primaryCta.to} className="home-btn-primary">
            <Layers size={18} />
            <span>{HOME_HERO_DATA.primaryCta.label}</span>
            <ArrowRight size={18} />
          </Link>

          <Link
            to={HOME_HERO_DATA.secondaryCta.to}
            className="home-btn-secondary"
          >
            <FolderKanban size={18} />
            <span>{HOME_HERO_DATA.secondaryCta.label}</span>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HomeHero;
