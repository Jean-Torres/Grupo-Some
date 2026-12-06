import React from "react";
import { ArrowRight, Layers } from "lucide-react";
import "./AboutCallToAction.css";
import { Link } from "../../router/Router";

const AboutCallToAction = () => {
  return (
    <section className="about-cta-section" aria-labelledby="about-cta-heading">
      <div className="about-container">
        <div className="about-cta-panel">
          <h2 id="about-cta-heading">
            Una organización, múltiples capacidades, un propósito común.
          </h2>
          <p>
            Construir empresas es importante. Construir oportunidades a través
            de ellas es nuestro propósito.
          </p>

          <div className="about-cta-buttons">
            <Link to="/proyectos" className="about-btn-primary">
              <span>Explora nuestros proyectos</span>
              <ArrowRight size={18} />
            </Link>
            <Link to="/estructura" className="about-btn-secondary">
              <Layers size={18} />
              <span>Conoce nuestro modelo</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutCallToAction;
