import React, { useState, useMemo } from 'react';
import { Calculator, Info, RotateCcw } from 'lucide-react';
import { DISTRIBUTION_MODEL, formatCOP } from '../../data/finance';
import './FinancialSimulator.css';

const DEFAULT_AMOUNT = 10000000;

const PRESET_AMOUNTS = [
  { label: '$5.000.000 COP', value: 5000000 },
  { label: '$10.000.000 COP', value: 10000000 },
  { label: '$25.000.000 COP', value: 25000000 },
  { label: '$50.000.000 COP', value: 50000000 },
];

const FinancialSimulator = () => {
  const [rawDigits, setRawDigits] = useState(String(DEFAULT_AMOUNT));

  const numericAmount = useMemo(() => {
    const parsed = parseInt(rawDigits, 10);
    return Number.isNaN(parsed) ? 0 : Math.max(0, parsed);
  }, [rawDigits]);

  const handleInputChange = (e) => {
    const onlyDigits = e.target.value.replace(/\D/g, '');
    setRawDigits(onlyDigits.slice(0, 13));
  };

  const formattedInputDisplay = useMemo(() => {
    if (!rawDigits) return '';
    return new Intl.NumberFormat('es-CO').format(numericAmount);
  }, [rawDigits, numericAmount]);

  const allocations = useMemo(() => {
    return DISTRIBUTION_MODEL.map((item) => ({
      ...item,
      amount: Math.round((numericAmount * item.percentage) / 100),
    }));
  }, [numericAmount]);

  // SVG Donut dynamic parameters
  const radius = 78;
  const circumference = 2 * Math.PI * radius;
  let cumulativePercent = 0;

  return (
    <section
      id="simulador-financiero"
      className="fin-section fin-sim-section"
      aria-labelledby="sim-heading"
    >
      <div className="fin-container">
        <div className="fin-header-centered">
          <span className="fin-eyebrow">Herramienta Interactiva</span>
          <h2 id="sim-heading">Explora cómo se distribuirían los recursos.</h2>
          <p className="fin-lead">
            Ingresa un valor de <strong>utilidades distribuibles</strong> en
            pesos colombianos (COP) para visualizar cómo se aplicaría la
            propuesta de distribución institucional.
          </p>
        </div>

        <div className="sim-workspace">
          {/* Columna izquierda: Entrada + Aclaraciones */}
          <div className="sim-input-panel">
            <div className="sim-panel-header">
              <Calculator size={20} />
              <h3>Base de cálculo (COP)</h3>
            </div>

            <label htmlFor="sim-amount-input" className="sim-label">
              Utilidades distribuibles habilitadas:
            </label>

            <div className="sim-currency-field">
              <span className="currency-prefix">$</span>
              <input
                id="sim-amount-input"
                type="text"
                inputMode="numeric"
                value={formattedInputDisplay}
                onChange={handleInputChange}
                placeholder="10.000.000"
                aria-describedby="sim-base-note"
              />
              <span className="currency-suffix">COP</span>
            </div>

            <div className="sim-formatted-readout">
              Valor ingresado: <strong>{formatCOP(numericAmount)}</strong>
            </div>

            {/* Valores rápidos de ejemplo */}
            <div className="sim-presets">
              <span className="presets-label">Ejemplos ilustrativos:</span>
              <div className="presets-row">
                {PRESET_AMOUNTS.map((preset) => (
                  <button
                    key={preset.value}
                    type="button"
                    className={`preset-btn ${
                      numericAmount === preset.value ? 'is-active' : ''
                    }`}
                    onClick={() => setRawDigits(String(preset.value))}
                  >
                    {preset.label}
                  </button>
                ))}
                <button
                  type="button"
                  className="preset-reset-btn"
                  onClick={() => setRawDigits(String(DEFAULT_AMOUNT))}
                  title="Restablecer ejemplo de $10.000.000 COP"
                >
                  <RotateCcw size={14} />
                  <span>Restablecer</span>
                </button>
              </div>
            </div>

            {/* Aclaración clave sobre la base de cálculo */}
            <div id="sim-base-note" className="sim-clarification-box">
              <Info size={17} />
              <p>
                <strong>Importante:</strong> El valor introducido corresponde a
                la <strong>base de excedentes ya habilitada para distribución</strong>,
                después de haber cubierto costos, gastos, obligaciones
                tributarias y de haber descontado la reinversión mínima
                propuesta (40%). Por ello, este simulador distribuye el 100% del
                monto ingresado entre las cuatro categorías.
              </p>
            </div>
          </div>

          {/* Columna derecha: Gráfico dinámico + Desglose monetario */}
          <div className="sim-results-panel" aria-live="polite">
            <div className="sim-visual-row">
              <div className="sim-donut-box">
                <svg
                  viewBox="0 0 200 200"
                  className="sim-donut-svg"
                  role="img"
                  aria-label={`Distribución simulada para ${formatCOP(numericAmount)}`}
                >
                  {allocations.map((item) => {
                    const dash = `${
                      (item.percentage / 100) * circumference
                    } ${circumference}`;
                    const offset = -((cumulativePercent / 100) * circumference);
                    cumulativePercent += item.percentage;

                    return (
                      <circle
                        key={item.id}
                        cx="100"
                        cy="100"
                        r={radius}
                        fill="transparent"
                        stroke={item.color}
                        strokeWidth="24"
                        strokeDasharray={dash}
                        strokeDashoffset={offset}
                        transform="rotate(-90 100 100)"
                      />
                    );
                  })}
                </svg>
                <div className="sim-donut-center">
                  <small>Total distribuible</small>
                  <strong>100%</strong>
                </div>
              </div>

              <div className="sim-bars-box">
                {allocations.map((item) => (
                  <div key={item.id} className="sim-bar-item">
                    <div className="sim-bar-meta">
                      <span className="sim-bar-title">
                        <span
                          className="sim-dot"
                          style={{ backgroundColor: item.color }}
                        />
                        {item.label} ({item.percentage}%)
                      </span>
                      <strong>{formatCOP(item.amount)}</strong>
                    </div>
                    <div className="sim-bar-track">
                      <div
                        className="sim-bar-fill"
                        style={{
                          width: `${numericAmount > 0 ? item.percentage : 0}%`,
                          backgroundColor: item.color,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Tarjetas resumen */}
            <div className="sim-cards-grid">
              {allocations.map((item) => (
                <div
                  key={item.id}
                  className="sim-result-card"
                  style={{ borderTopColor: item.color }}
                >
                  <div className="sim-card-top">
                    <span>{item.label}</span>
                    <span className="sim-card-pct">{item.percentage}%</span>
                  </div>
                  <div className="sim-card-amount">
                    {formatCOP(item.amount)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinancialSimulator;
