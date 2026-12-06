import React from 'react';
import {
  Check,
  ArrowRight,
  AlertTriangle,
  RefreshCw,
} from 'lucide-react';
import {
  MIN_REINVESTMENT_PERCENT,
  REINVESTMENT_DESTINATIONS,
  REINVESTMENT_CYCLE_STEPS,
} from '../../data/finance';
import './ReinvestmentSection.css';

const ReinvestmentSection = () => {
  return (
    <section className="fin-section fin-reinv-section" aria-labelledby="reinv-heading">
      <div className="fin-container">
        <div className="reinv-top-grid">
          <div className="reinv-intro">
            <span className="fin-eyebrow">Fortalecimiento Interno</span>
            <h2 id="reinv-heading">Primero fortalecemos, después distribuimos.</h2>
            <p>
              Ninguna empresa puede sostener su crecimiento si distribuye la
              totalidad de sus recursos sin fortalecer su propia base operativa.
              Por ello, la reinversión constituye una prioridad antes de
              habilitar cualquier distribución de excedentes.
            </p>

            <div className="reinv-benchmark-card">
              <div className="benchmark-value">
                <span>Mínimo propuesto de reinversión</span>
                <strong>{MIN_REINVESTMENT_PERCENT}% de las utilidades</strong>
              </div>
              <p>
                Referencia institucional orientada a preservar y ampliar la
                capacidad productiva de cada unidad empresarial.
              </p>
            </div>
          </div>

          <div className="reinv-destinations-box">
            <h3>Destinos prioritarios de la reinversión</h3>
            <ul className="reinv-dest-list">
              {REINVESTMENT_DESTINATIONS.map((dest, idx) => (
                <li key={idx}>
                  <span className="dest-check">
                    <Check size={16} />
                  </span>
                  <span>{dest}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Representación gráfica del ciclo de reinversión */}
        <div className="reinv-cycle-panel">
          <div className="reinv-cycle-header">
            <RefreshCw size={18} />
            <span>Ciclo de Fortalecimiento y Expansión Productiva</span>
          </div>

          <div className="reinv-cycle-steps">
            {REINVESTMENT_CYCLE_STEPS.map((step, idx) => (
              <React.Fragment key={step.id}>
                <div className="cycle-step-pill">
                  <span className="step-num">0{idx + 1}</span>
                  <span className="step-text">{step.label}</span>
                </div>
                {idx < REINVESTMENT_CYCLE_STEPS.length - 1 && (
                  <span className="cycle-arrow" aria-hidden="true">
                    <ArrowRight size={18} />
                  </span>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Aclaración técnica entre utilidades contables y flujo de caja */}
        <div className="reinv-liquidity-callout" role="note">
          <AlertTriangle size={20} />
          <div>
            <h4>Utilidades contables vs. Flujo de caja disponible</h4>
            <p>
              Una utilidad contable no equivale automáticamente a efectivo
              disponible en caja. Tanto la reinversión como cualquier eventual
              distribución deben respetar estrictamente la liquidez real, el
              capital de trabajo necesario y los compromisos financieros,
              laborales y tributarios de cada empresa.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ReinvestmentSection;
