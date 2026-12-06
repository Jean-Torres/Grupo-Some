import React from 'react';
import { ShieldCheck, TrendingUp, HeartHandshake } from 'lucide-react';
import { PHILOSOPHY_OBJECTIVES } from '../../data/finance';
import './FinancialPhilosophy.css';

const ICONS_MAP = {
  ShieldCheck,
  TrendingUp,
  HeartHandshake,
};

const FinancialPhilosophy = () => {
  return (
    <section className="fin-section fin-philosophy-section" aria-labelledby="phil-heading">
      <div className="fin-container">
        <div className="fin-header-centered">
          <span className="fin-eyebrow">Filosofía Financiera</span>
          <h2 id="phil-heading">El crecimiento económico debe tener un propósito.</h2>
          <p className="fin-lead">
            En Grupo SOME entendemos las finanzas como una herramienta para
            construir sostenibilidad, fortalecer empresas y generar nuevas
            oportunidades.
          </p>
          <p className="fin-sublead">
            Nuestra visión consiste en desarrollar un sistema empresarial donde
            los recursos producidos no se destinen únicamente al crecimiento
            individual de cada unidad productiva, sino que también contribuyan al
            fortalecimiento del conjunto y al desarrollo de nuevos proyectos.
          </p>
        </div>

        <div className="fin-objectives-grid">
          {PHILOSOPHY_OBJECTIVES.map((obj) => {
            const IconComponent = ICONS_MAP[obj.icono] || ShieldCheck;
            return (
              <article key={obj.id} className="fin-objective-card">
                <div className="objective-icon-box">
                  <IconComponent size={24} />
                </div>
                <h3>{obj.titulo}</h3>
                <p>{obj.descripcion}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FinancialPhilosophy;
