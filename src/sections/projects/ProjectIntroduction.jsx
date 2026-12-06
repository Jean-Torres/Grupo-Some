import React from "react";
import { Compass, Building2, Sprout, ArrowRight } from "lucide-react";
import "./ProjectIntroduction.css";

const ProjectsIntroduction = () => {
  return (
    <section
      className="proj-intro-section"
      aria-labelledby="proj-intro-heading"
    >
      <div className="proj-container">
        <div className="proj-intro-grid">
          <div className="proj-intro-text">
            <span className="proj-eyebrow">Visión de Desarrollo</span>
            <h2 id="proj-intro-heading">
              Construyendo nuestro futuro, proyecto a proyecto.
            </h2>
            <p>
              En Grupo SOME entendemos que el desarrollo requiere planificación,
              inversión y ejecución. Por eso promovemos iniciativas que buscan
              fortalecer diferentes sectores económicos, generar oportunidades y
              construir una economía más diversificada.
            </p>
            <p className="proj-intro-secondary">
              Cada iniciativa articulada desde Zaragoza, Antioquia, responde a
              una lógica de sistema: crear unidades productivas viables cuyos
              resultados impulsen nuevas industrias y proyectos sociales.
            </p>
          </div>

          <div
            className="proj-vision-diagram"
            aria-label="Conexión entre visión institucional y proyectos"
          >
            <div className="vision-flow-card">
              <div className="vision-node">
                <div className="vision-node-icon icon-dark">
                  <Compass size={22} />
                </div>
                <div>
                  <span className="vision-step-label">
                    1. Dirección Estratégica
                  </span>
                  <h3>Visión Grupo SOME</h3>
                  <p>
                    Planificación territorial, articulación sectorial y
                    asignación responsable de recursos.
                  </p>
                </div>
              </div>

              <div className="vision-flow-arrow" aria-hidden="true">
                <ArrowRight size={18} />
              </div>

              <div className="vision-node node-highlight">
                <div className="vision-node-icon icon-red">
                  <Building2 size={22} />
                </div>
                <div>
                  <span className="vision-step-label">2. Materialización</span>
                  <h3>Proyectos y Unidades Productivas</h3>
                  <p>
                    Iniciativas en agroindustria, agricultura, tecnología y
                    desarrollo social.
                  </p>
                </div>
              </div>

              <div className="vision-flow-arrow" aria-hidden="true">
                <ArrowRight size={18} />
              </div>

              <div className="vision-node">
                <div className="vision-node-icon icon-dark">
                  <Sprout size={22} />
                </div>
                <div>
                  <span className="vision-step-label">
                    3. Impacto Colectivo
                  </span>
                  <h3>Reinversión y Bienestar</h3>
                  <p>
                    Generación de empleo, diversificación económica y
                    financiamiento de nuevas iniciativas.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectsIntroduction;
