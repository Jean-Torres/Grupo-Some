import React, { useState } from 'react';
import { RefreshCw, ShieldAlert, ArrowUpRight } from 'lucide-react';
import { ECONOMIC_CYCLE_STAGES } from '../../data/finance';
import './EconomicCycle.css';

const EconomicCycle = () => {
  const [selectedStage, setSelectedStage] = useState(ECONOMIC_CYCLE_STAGES[0]);

  return (
    <section className="fin-section fin-cycle-section" aria-labelledby="cycle-heading">
      <div className="fin-container">
        <div className="fin-header-centered fin-header-light">
          <span className="fin-eyebrow">Funcionamiento del Sistema</span>
          <h2 id="cycle-heading">
            Una economía que impulsa su propio crecimiento.
          </h2>
          <p className="fin-lead">
            Selecciona cada etapa para comprender cómo se articulan la
            producción, el cumplimiento de obligaciones, la reinversión y el
            impulso a nuevas unidades productivas.
          </p>
        </div>

        <div className="econ-cycle-workspace">
          {/* Lista interactiva de las 7 etapas */}
          <div className="econ-stages-list" role="tablist" aria-label="Etapas del ciclo económico">
            {ECONOMIC_CYCLE_STAGES.map((stage) => {
              const isSelected = selectedStage.step === stage.step;
              return (
                <button
                  key={stage.step}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`econ-stage-btn ${isSelected ? 'is-active' : ''}`}
                  onClick={() => setSelectedStage(stage)}
                >
                  <span className="stage-badge">Etapa {stage.step}</span>
                  <span className="stage-title">{stage.titulo}</span>
                </button>
              );
            })}
          </div>

          {/* Panel de explicación detallada */}
          <div className="econ-stage-detail" role="tabpanel" aria-live="polite">
            <div className="stage-detail-top">
              <span className="detail-step-pill">
                Etapa {selectedStage.step} de {ECONOMIC_CYCLE_STAGES.length}
              </span>
              <RefreshCw size={18} className="detail-spin-icon" />
            </div>

            <h3>{selectedStage.titulo}</h3>
            <p className="stage-detail-summary">{selectedStage.resumen}</p>

            <div className="stage-condition-box">
              <ShieldAlert size={18} />
              <div>
                <strong>Criterio de prudencia y gobierno:</strong>
                <p>{selectedStage.condicion}</p>
              </div>
            </div>

            <div className="stage-feedback-note">
              <ArrowUpRight size={17} />
              <span>
                <strong>Retroalimentación del sistema:</strong> Cuando los
                nuevos proyectos empresariales de la Etapa 7 alcanzan madurez
                operativa, se integran como nuevas unidades productivas en la
                Etapa 1, sujeto siempre a resultados positivos, liquidez y
                decisiones autorizadas.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EconomicCycle;
