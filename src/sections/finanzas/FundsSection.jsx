import React from 'react';
import { Shield, Briefcase, TrendingUp, HeartHandshake, Info } from 'lucide-react';
import { FUNDS_AND_RESERVES } from '../../data/finance';
import './FundsSection.css';

const FUND_ICONS = {
  'fondo-monetario': Shield,
  'capital-trabajo': Briefcase,
  'reserva-inversion': TrendingUp,
  'proyectos-sociales': HeartHandshake,
};

const FundsSection = () => {
  return (
    <section className="fin-section fin-funds-section" aria-labelledby="funds-heading">
      <div className="fin-container">
        <div className="fin-header-centered">
          <span className="fin-eyebrow">Respaldo y Previsión</span>
          <h2 id="funds-heading">
            Prepararnos para crecer también significa estar preparados para los
            momentos difíciles.
          </h2>
          <p className="fin-lead">
            Una gestión responsable exige diferenciar entre los recursos que
            sostienen la operación diaria, las reservas para contingencias y
            los recursos destinados a expansión o impacto social.
          </p>
        </div>

        <div className="funds-grid">
          {FUNDS_AND_RESERVES.map((fund) => {
            const IconComponent = FUND_ICONS[fund.id] || Shield;
            return (
              <article key={fund.id} className="fund-card">
                <div className="fund-card-top">
                  <div className="fund-icon-box">
                    <IconComponent size={22} />
                  </div>
                  <span className="fund-focus-pill">{fund.enfoque}</span>
                </div>

                <h3>{fund.titulo}</h3>
                <p className="fund-desc">{fund.descripcion}</p>

                <div className="fund-note">
                  <Info size={14} />
                  <span>{fund.nota}</span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FundsSection;
