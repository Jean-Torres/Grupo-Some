import React from "react";
import {
  BookOpenCheck,
  FileSpreadsheet,
  Eye,
  Scale,
  ArrowRight,
  Info,
} from "lucide-react";
import { TRANSPARENCY_PRINCIPLES } from "../../data/finance";
import "./TransparencySection.css";

const ICONS = {
  BookOpenCheck,
  FileSpreadsheet,
  Eye,
  Scale,
};

const TransparencySection = () => {
  return (
    <section
      className="fin-section fin-transparency-section"
      aria-labelledby="transp-heading"
    >
      <div className="fin-container">
        <div className="fin-header-centered">
          <span className="fin-eyebrow">Gobierno y Control</span>
          <h2 id="transp-heading">
            La confianza se construye con transparencia.
          </h2>
          <p className="fin-lead">
            Un sistema empresarial sostenible necesita mecanismos de control que
            permitan conocer cómo se generan, administran y utilizan los
            recursos.
          </p>
        </div>

        {/* 4 Principios */}
        <div className="transp-principles-grid">
          {TRANSPARENCY_PRINCIPLES.map((item) => {
            const IconComponent = ICONS[item.icono] || BookOpenCheck;
            return (
              <article key={item.id} className="transp-card">
                <div className="transp-icon">
                  <IconComponent size={22} />
                </div>
                <h3>{item.titulo}</h3>
                <p>{item.descripcion}</p>
              </article>
            );
          })}
        </div>

        {/* Composición visual del proceso de control financiero */}
        <div className="transp-process-box">
          <h3>Esquema Propuesto de Control y Trazabilidad Financiera</h3>
          <div className="transp-process-flow">
            <div className="process-node">
              <span className="p-step">1</span>
              <strong>Registro Organizado</strong>
              <small>
                Soporte contable de operaciones, activos, pasivos y patrimonio
              </small>
            </div>
            <ArrowRight size={20} className="p-arrow" aria-hidden="true" />
            <div className="process-node">
              <span className="p-step">2</span>
              <strong>Revisión y Supervisión</strong>
              <small>
                Evaluación periódica de resultados, liquidez y cumplimiento
              </small>
            </div>
            <ArrowRight size={20} className="p-arrow" aria-hidden="true" />
            <div className="process-node">
              <span className="p-step">3</span>
              <strong>Decisión Documentada</strong>
              <small>
                Justificación formal de reinversiones y asignaciones
              </small>
            </div>
            <ArrowRight size={20} className="p-arrow" aria-hidden="true" />
            <div className="process-node">
              <span className="p-step">4</span>
              <strong>Rendición de Cuentas</strong>
              <small>
                Informes claros y comprensibles para los órganos institucionales
              </small>
            </div>
          </div>

          <div className="transp-disclaimer">
            <Info size={16} />
            <span>
              Los mecanismos aquí descritos corresponden al marco de gobierno y
              control que Grupo SOME proyecta formalizar e implementar
              progresivamente junto con el desarrollo de sus unidades
              empresariales.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TransparencySection;
