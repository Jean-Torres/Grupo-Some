import React from "react";
import { ArrowRight } from "lucide-react";
import "./ProjectsCallToAction.css";
import { Link } from "../../router/Router";

const ProjectsCallToAction = () => {
  return (
    <section className="proj-cta-section" aria-labelledby="proj-cta-heading">
      <div className="proj-container">
        <div className="proj-cta-card">
          <h2 id="proj-cta-heading">
            El desarrollo también comienza con nuevas ideas.
          </h2>
          <p>
            Creemos que las oportunidades pueden surgir de las necesidades de
            nuestras comunidades, de la innovación y de la capacidad de
            transformar los recursos disponibles.
          </p>
          <Link to="/#nosotros" className="proj-cta-button">
            <span>Conoce nuestra visión</span>
            <ArrowRight size={19} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ProjectsCallToAction;
