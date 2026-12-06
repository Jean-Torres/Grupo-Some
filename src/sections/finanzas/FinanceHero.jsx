import React from "react";
import { ArrowDown, Shield, TrendingUp, PieChart } from "lucide-react";
import "./FinanceHero.css";

const FinanceHero = ({ onExploreClick }) => {
  return (
    <section className="fin-hero" aria-labelledby="fin-hero-title">
      <div className="fin-container fin-hero-grid">
        <div className="fin-hero-content">
          <div className="fin-hero-pill">
            <Shield size={15} />
            <span>Gestión Económica y Propósito Institucional</span>
          </div>

          <h1 id="fin-hero-title" className="fin-hero-title">
            Los recursos construyen oportunidades.
          </h1>

          <p className="fin-hero-subtitle">
            Creemos en una economía donde los recursos no terminan en una sola
            empresa, sino que se convierten en oportunidades para construir
            nuevas capacidades productivas y contribuir al bienestar colectivo.
          </p>

          <div className="fin-hero-actions">
            <button
              type="button"
              className="fin-hero-btn"
              onClick={onExploreClick}
            >
              <span>Conoce nuestro modelo financiero</span>
              <ArrowDown size={18} />
            </button>
          </div>
        </div>

        {/* Composición visual arquitectónica de economía con propósito */}
        <div className="fin-hero-visual" aria-hidden="true">
          <div className="fin-arch-card">
            <div className="fin-arch-header">
              <PieChart size={18} />
              <span>Arquitectura de Asignación Propuesta</span>
            </div>

            <div className="fin-arch-bars">
              <div className="arch-bar-row">
                <div className="arch-bar-label">
                  <span>Reinversión Productiva</span>
                  <strong>Prioridad (Ref. mín. 40%)</strong>
                </div>
                <div className="arch-bar-track">
                  <div
                    className="arch-bar-fill fill-dark"
                    style={{ width: "40%" }}
                  />
                </div>
              </div>

              <div className="arch-bar-divider">
                <span>Excedente Sujeto a Distribución (100%)</span>
              </div>

              <div className="arch-bar-row">
                <div className="arch-bar-label">
                  <span>Beneficios para trabajadores</span>
                  <strong>30%</strong>
                </div>
                <div className="arch-bar-track">
                  <div
                    className="arch-bar-fill fill-dark"
                    style={{ width: "30%" }}
                  />
                </div>
              </div>

              <div className="arch-bar-row">
                <div className="arch-bar-label">
                  <span>Obras sociales</span>
                  <strong>30%</strong>
                </div>
                <div className="arch-bar-track">
                  <div
                    className="arch-bar-fill fill-slate"
                    style={{ width: "30%" }}
                  />
                </div>
              </div>

              <div className="arch-bar-row">
                <div className="arch-bar-label">
                  <span>Grupo SOME (Nuevas industrias)</span>
                  <strong>25%</strong>
                </div>
                <div className="arch-bar-track">
                  <div
                    className="arch-bar-fill fill-red"
                    style={{ width: "25%" }}
                  />
                </div>
              </div>

              <div className="arch-bar-row">
                <div className="arch-bar-label">
                  <span>Fondo monetario</span>
                  <strong>15%</strong>
                </div>
                <div className="arch-bar-track">
                  <div
                    className="arch-bar-fill fill-amber"
                    style={{ width: "15%" }}
                  />
                </div>
              </div>
            </div>

            <div className="fin-arch-footer">
              <TrendingUp size={15} />
              <span>
                Modelo conceptual sujeto a liquidez y políticas institucionales
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinanceHero;
