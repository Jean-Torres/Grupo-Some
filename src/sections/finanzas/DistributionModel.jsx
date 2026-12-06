import React, { useState } from 'react';
import { Info, CheckCircle2 } from 'lucide-react';
import { DISTRIBUTION_MODEL, MIN_REINVESTMENT_PERCENT } from '../../data/finance';
import './DistributionModel.css';

const DistributionModel = () => {
  const [activeSegment, setActiveSegment] = useState(DISTRIBUTION_MODEL[0]);

  // Cálculo de arcos SVG para el Donut Chart (radio = 84, circunferencia ≈ 527.79)
  const radius = 84;
  const circumference = 2 * Math.PI * radius;
  let cumulativePercent = 0;

  return (
    <section
      id="modelo-distribucion"
      className="fin-section fin-distribution-section"
      aria-labelledby="dist-heading"
    >
      <div className="fin-container">
        <div className="fin-header-centered">
          <span className="fin-eyebrow">Asignación de Excedentes</span>
          <h2 id="dist-heading">
            Un modelo de distribución orientado al crecimiento colectivo.
          </h2>
          <p className="fin-lead">
            Como referencia conceptual, después de cubrir los compromisos
            operativos, financieros, tributarios y demás obligaciones
            correspondientes, y de garantizar una reinversión mínima del{' '}
            <strong>{MIN_REINVESTMENT_PERCENT}% de las utilidades distribuibles</strong>,
            se plantea la siguiente distribución del excedente sujeto a
            distribución:
          </p>
        </div>

        {/* Interactive Donut Chart + Detail Card */}
        <div className="dist-interactive-grid">
          <div className="dist-chart-card">
            <div className="donut-wrapper">
              <svg
                viewBox="0 0 220 220"
                className="donut-svg"
                role="img"
                aria-label="Gráfico circular del modelo de distribución propuesto: Grupo SOME 25%, Beneficios para trabajadores 30%, Obras sociales 30%, Fondo monetario 15%"
              >
                {DISTRIBUTION_MODEL.map((item) => {
                  const strokeDasharray = `${
                    (item.percentage / 100) * circumference
                  } ${circumference}`;
                  const strokeDashoffset = -(
                    (cumulativePercent / 100) *
                    circumference
                  );
                  cumulativePercent += item.percentage;

                  const isSelected = activeSegment.id === item.id;

                  return (
                    <circle
                      key={item.id}
                      cx="110"
                      cy="110"
                      r={radius}
                      fill="transparent"
                      stroke={item.color}
                      strokeWidth={isSelected ? 32 : 26}
                      strokeDasharray={strokeDasharray}
                      strokeDashoffset={strokeDashoffset}
                      transform="rotate(-90 110 110)"
                      className={`donut-segment ${isSelected ? 'is-active' : ''}`}
                      tabIndex={0}
                      role="button"
                      aria-label={`${item.labelChart || item.label}: ${item.percentage}%`}
                      onMouseEnter={() => setActiveSegment(item)}
                      onFocus={() => setActiveSegment(item)}
                      onClick={() => setActiveSegment(item)}
                    />
                  );
                })}
              </svg>

              <div className="donut-center-info" aria-live="polite">
                <span
                  className="donut-center-percent"
                  style={{ color: activeSegment.color }}
                >
                  {activeSegment.percentage}%
                </span>
                <span className="donut-center-label">
                  {activeSegment.labelChart || activeSegment.label}
                </span>
              </div>
            </div>

            {/* Leyenda interactiva */}
            <div className="donut-legend-list">
              {DISTRIBUTION_MODEL.map((item) => {
                const isSelected = activeSegment.id === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    className={`donut-legend-btn ${isSelected ? 'is-selected' : ''}`}
                    onMouseEnter={() => setActiveSegment(item)}
                    onClick={() => setActiveSegment(item)}
                    aria-pressed={isSelected}
                  >
                    <span
                      className="legend-swatch"
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="legend-name">
                      {item.labelChart || item.label}
                    </span>
                    <strong className="legend-pct">{item.percentage}%</strong>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Panel de inspección del segmento seleccionado */}
          <div className="dist-detail-panel" aria-live="polite">
            <div
              className="dist-panel-bar"
              style={{ backgroundColor: activeSegment.color }}
            />
            <span className="dist-panel-tag">
              Detalle del componente seleccionado
            </span>
            <div className="dist-panel-header">
              <h3>{activeSegment.label}</h3>
              <span
                className="dist-panel-badge"
                style={{ backgroundColor: activeSegment.color }}
              >
                {activeSegment.percentage}%
              </span>
            </div>
            <p className="dist-panel-short">{activeSegment.shortDesc}</p>
            <p className="dist-panel-long">{activeSegment.detailDesc}</p>

            <div className="dist-base-reminder">
              <CheckCircle2 size={16} />
              <span>
                Calculado exclusivamente sobre el{' '}
                <strong>excedente sujeto a distribución</strong>, después de
                obligaciones legales, tributarias y reservas aplicables.
              </span>
            </div>
          </div>
        </div>

        {/* Desglose debajo del gráfico */}
        <div className="dist-breakdown-grid">
          {DISTRIBUTION_MODEL.map((item) => (
            <article key={item.id} className="dist-breakdown-card">
              <div className="breakdown-top">
                <span
                  className="breakdown-pct"
                  style={{ color: item.color }}
                >
                  {item.percentage}%
                </span>
                <h3>{item.label}</h3>
              </div>
              <p>{item.shortDesc}</p>
            </article>
          ))}
        </div>

        {/* Nota institucional obligatoria */}
        <div className="dist-institutional-note" role="note">
          <Info size={18} />
          <p>
            <strong>Modelo de distribución propuesto.</strong> Su aplicación
            dependerá de la situación financiera, las obligaciones de cada
            empresa y las políticas institucionales que se establezcan. No
            representa resultados financieros reales ni una distribución
            automática de los ingresos o del efectivo disponible.
          </p>
        </div>
      </div>
    </section>
  );
};

export default DistributionModel;
