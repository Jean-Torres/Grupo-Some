import React from 'react';
import { Network } from 'lucide-react';
import './FinancialVision.css';

const FinancialVision = () => {
  return (
    <section className="fin-vision-section" aria-labelledby="fin-vision-heading">
      <div className="fin-container fin-vision-grid">
        <div className="fin-vision-image-box">
          <img
            src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=80"
            alt="Cooperación empresarial, trabajo en equipo y desarrollo productivo"
            loading="lazy"
          />
          <div className="vision-image-caption">
            <Network size={16} />
            <span>Sistema empresarial interconectado · Crecimiento compartido</span>
          </div>
        </div>

        <div className="fin-vision-content">
          <span className="fin-eyebrow">Visión Económica</span>
          <h2 id="fin-vision-heading">
            No queremos construir empresas que crezcan solas. Queremos construir
            empresas que ayuden a construir otras empresas.
          </h2>
          <p>
            El verdadero potencial de nuestro modelo está en desarrollar
            capacidades económicas que puedan multiplicarse, permitiendo que el
            crecimiento de una unidad productiva contribuya a generar nuevas
            oportunidades para otras.
          </p>
        </div>
      </div>
    </section>
  );
};

export default FinancialVision;
