import React from "react";
import { ArrowRight } from "lucide-react";
import "./FinanceCallToAction.css";
import { Link } from "../../router/Router";

const FinanceCallToAction = () => {
  return (
    <section className="fin-cta-section" aria-labelledby="fin-cta-heading">
      <div className="fin-container">
        <div className="fin-cta-box">
          <h2 id="fin-cta-heading">
            Construir una economía sostenible requiere visión, disciplina y
            responsabilidad.
          </h2>
          <p>
            Nuestro compromiso es desarrollar un modelo empresarial donde el
            crecimiento económico y el bienestar colectivo puedan avanzar
            juntos.
          </p>
          <Link to="/proyectos" className="fin-cta-btn">
            <span>Conoce nuestros proyectos</span>
            <ArrowRight size={19} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FinanceCallToAction;
