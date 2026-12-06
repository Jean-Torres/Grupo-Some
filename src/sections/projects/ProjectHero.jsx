import React from "react";
import { ArrowDown, MapPin, Layers } from "lucide-react";
import "./ProjectHero.css";

const ProjectsHero = ({ onExploreClick }) => {
  return (
    <section className="proj-hero" aria-labelledby="proj-hero-heading">
      <div className="proj-hero-bg" aria-hidden="true" />
      <div className="proj-hero-overlay" aria-hidden="true" />

      <div className="proj-container proj-hero-content">
        <div className="proj-hero-badge">
          <MapPin size={15} />
          <span>Portafolio Institucional · Zaragoza, Antioquia, Colombia</span>
        </div>

        <h1 id="proj-hero-heading" className="proj-hero-title">
          Ideas que se convierten en oportunidades.
        </h1>

        <p className="proj-hero-subtitle">
          Cada proyecto representa una oportunidad para construir empresas,
          desarrollar capacidades y generar nuevas fuentes de crecimiento.
        </p>

        <div className="proj-hero-actions">
          <button
            type="button"
            className="proj-hero-btn-primary"
            onClick={onExploreClick}
          >
            <span>Explorar proyectos</span>
            <ArrowDown size={18} />
          </button>

          <div className="proj-hero-meta">
            <Layers size={16} />
            <span>Iniciativas en estructuración y desarrollo territorial</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectsHero;
