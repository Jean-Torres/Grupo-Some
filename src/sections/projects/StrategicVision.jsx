import React from "react";
import { Sprout, Factory, Truck, Cpu, Network } from "lucide-react";
import { STRATEGIC_SECTORS } from "../../data/projects";
import "./StrategicVision.css";

const SECTOR_ICONS = {
  primario: Sprout,
  secundario: Factory,
  terciario: Truck,
  cuaternario: Cpu,
};

const StrategicVision = () => {
  return (
    <section
      className="proj-strategic-section"
      aria-labelledby="strategic-heading"
    >
      <div className="proj-container">
        <div className="strategic-header">
          <span className="proj-eyebrow">Diversificación Económica</span>
          <h2 id="strategic-heading">
            No buscamos depender de una sola fuente de riqueza.
          </h2>
          <p>
            Las economías que dependen de una sola actividad productiva pueden
            enfrentar dificultades cuando esta pierde fuerza o desaparece.
            Nuestra visión consiste en desarrollar diferentes capacidades
            productivas que permitan construir una economía más resistente,
            diversificada y sostenible.
          </p>
        </div>

        <div className="strategic-hub-banner">
          <Network size={20} />
          <span>
            Ecosistema Productivo Interconectado · Complementariedad entre
            Agricultura, Industria, Servicios y Conocimiento
          </span>
        </div>

        <div className="strategic-sectors-grid">
          {STRATEGIC_SECTORS.map((sec) => {
            const IconComponent = SECTOR_ICONS[sec.id] || Sprout;
            return (
              <article key={sec.id} className="strategic-sector-card">
                <div className="sector-card-top">
                  <div className="sector-icon-box">
                    <IconComponent size={22} />
                  </div>
                  <span className="sector-level-pill">{sec.nivel}</span>
                </div>

                <h3>{sec.titulo}</h3>
                <p className="sector-desc">{sec.descripcion}</p>

                <div className="sector-role-box">
                  <strong>Aporte al sistema:</strong> {sec.rolSistema}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default StrategicVision;
