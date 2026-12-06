import React from "react";
import { ArrowRight, ArrowDown } from "lucide-react";
import { ORGANIZATIONAL_SYSTEM_LEVELS } from "../../data/aboutData";
import "./OrganizationalPhilosophy.css";
import { Link } from "../../router/Router";

const OrganizationalPhilosophy = () => {
  return (
    <section
      className="about-section org-system-section"
      aria-labelledby="org-system-heading"
    >
      <div className="about-container org-system-grid">
        <div className="org-system-intro">
          <span className="about-eyebrow">Nuestra Forma de Construir</span>
          <h2 id="org-system-heading">
            No se trata solamente de crear empresas, sino de construir un
            sistema.
          </h2>
          <p>
            Cada nivel de nuestra organización cumple una función clara para que
            la actividad productiva, el acompañamiento técnico y la reinversión
            responsable trabajen de forma articulada.
          </p>

          <Link to="/estructura" className="org-structure-btn">
            <span>Conoce nuestra estructura</span>
            <ArrowRight size={18} />
          </Link>
        </div>

        <div
          className="org-diagram-stack"
          aria-label="Diagrama del sistema organizacional"
        >
          {ORGANIZATIONAL_SYSTEM_LEVELS.map((lvl, index) => (
            <React.Fragment key={lvl.step}>
              <div className="org-diagram-node">
                <span className="org-node-step">{lvl.step}</span>
                <div className="org-node-content">
                  <div className="org-node-title-row">
                    <strong>{lvl.actor}</strong>
                    <span>{lvl.accion}</span>
                  </div>
                  <p>{lvl.detalle}</p>
                </div>
              </div>
              {index < ORGANIZATIONAL_SYSTEM_LEVELS.length - 1 && (
                <div className="org-node-connector" aria-hidden="true">
                  <ArrowDown size={16} />
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OrganizationalPhilosophy;
