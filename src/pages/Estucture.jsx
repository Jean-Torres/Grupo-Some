import React from "react";
import {
  Network,
  Compass,
  Sliders,
  ShieldCheck,
  Users,
  Sprout,
  ArrowRight,
  Building2,
  Layers,
  Briefcase,
  Check,
  MapPin,
} from "lucide-react";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import OrgChartInteractive from "../sections/structure/OrgChartInteractive";
import {
  NIVELES_ESTRUCTURA,
  PRINCIPIOS_ORGANIZACIONALES,
} from "../data/estructuraData";
import "./Estructura.css";
import { Link } from "../router/Router";

const PRINCIPLE_ICONS = {
  Compass,
  Sliders,
  Network,
  ShieldCheck,
  Users,
  Sprout,
};

const Estructura = () => {
  return (
    <div className="estructura-page">
      <main>
        {/* 1. BANNER PRINCIPAL */}
        <section className="est-hero">
          <div className="est-container est-hero-grid">
            <div className="est-hero-content">
              <div className="est-territory-pill">
                <MapPin size={15} />
                <span>Modelo Institucional · Zaragoza, Antioquia</span>
              </div>
              <h1 className="est-hero-title">
                Una estructura para construir desarrollo.
              </h1>
              <p className="est-hero-subtitle">
                Organizamos capacidades, empresas y recursos bajo un modelo de
                cooperación y dirección estratégica, orientado a construir un
                sistema empresarial sostenible.
              </p>
            </div>

            {/* Representación visual de organización interconectada */}
            <div className="est-hero-visual" aria-hidden="true">
              <div className="network-hub">
                <div className="hub-ring ring-outer" />
                <div className="hub-ring ring-inner" />
                <div className="hub-center-node">
                  <Building2 size={28} />
                  <span>GRUPO SOME</span>
                  <small>Núcleo Central</small>
                </div>

                <div className="hub-satellite sat-top">
                  <Layers size={18} />
                  <span>Áreas / Ministerios</span>
                </div>
                <div className="hub-satellite sat-bottom-left">
                  <Briefcase size={18} />
                  <span>Empresas</span>
                </div>
                <div className="hub-satellite sat-bottom-right">
                  <Users size={18} />
                  <span>Colaboradores</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. PRESENTACIÓN DE LA ESTRUCTURA (4 NIVELES) */}
        <section className="est-section est-levels-section">
          <div className="est-container">
            <div className="est-section-header">
              <span className="est-eyebrow">Arquitectura Institucional</span>
              <h2>¿Cómo estamos organizados?</h2>
              <p className="est-lead">
                Grupo SOME funciona como un núcleo de dirección y coordinación
                que articula diferentes áreas productivas. Cada área desarrolla
                y supervisa empresas de su sector, promoviendo la cooperación,
                la eficiencia y el crecimiento conjunto.
              </p>
            </div>

            <div className="est-levels-grid">
              {NIVELES_ESTRUCTURA.map((nivel) => (
                <article key={nivel.id} className="est-level-card">
                  <div className="level-card-top">
                    <span className="level-number">{nivel.numero}</span>
                    <h3>{nivel.titulo}</h3>
                    <span className="level-sub">{nivel.subtitulo}</span>
                  </div>

                  <p className="level-desc">{nivel.descripcion}</p>

                  <div className="level-resp">
                    <h4>Funciones y responsabilidades:</h4>
                    <ul>
                      {nivel.responsabilidades.map((item, idx) => (
                        <li key={idx}>
                          <Check size={16} className="resp-icon" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 3. DIAGRAMA ORGANIZACIONAL INTERACTIVO */}
        <section className="est-section est-diagram-section" id="organigrama">
          <div className="est-container">
            <div className="est-section-header">
              <span className="est-eyebrow">Jerarquía y Articulación</span>
              <h2>Diagrama Organizacional Interactivo</h2>
              <p className="est-lead">
                Explora cada nivel de la estructura. Selecciona un nodo para
                consultar su rol institucional o despliega los subniveles para
                visualizar la relación jerárquica.
              </p>
            </div>

            <OrgChartInteractive />
          </div>
        </section>

        {/* 4. MODELO DE COOPERACIÓN */}
        <section className="est-section est-cooperation-section">
          <div className="est-container">
            <div className="est-section-header est-header-light">
              <span className="est-eyebrow">Sinergia Empresarial</span>
              <h2>Un sistema donde el crecimiento se construye en conjunto.</h2>
              <p className="est-lead">
                Las empresas no funcionan como unidades completamente aisladas,
                sino que forman parte de un sistema de cooperación diseñado para
                fortalecer tanto las capacidades individuales como las
                colectivas.
              </p>
            </div>

            <div className="est-coop-flow">
              <div className="coop-card">
                <div className="coop-step">01</div>
                <div className="coop-icon">
                  <Building2 size={26} />
                </div>
                <h3>Grupo SOME articula y coordina</h3>
                <p>
                  Define la visión institucional, alinea esfuerzos entre
                  sectores y canaliza recursos estratégicos hacia el desarrollo
                  territorial.
                </p>
              </div>

              <div className="coop-connector" aria-hidden="true">
                <ArrowRight size={24} />
              </div>

              <div className="coop-card">
                <div className="coop-step">02</div>
                <div className="coop-icon">
                  <Layers size={26} />
                </div>
                <h3>Las áreas supervisan y acompañan</h3>
                <p>
                  Brindan seguimiento técnico, identifican oportunidades de
                  mejora y aseguran que cada empresa opere bajo estándares
                  claros.
                </p>
              </div>

              <div className="coop-connector" aria-hidden="true">
                <ArrowRight size={24} />
              </div>

              <div className="coop-card">
                <div className="coop-step">03</div>
                <div className="coop-icon">
                  <Briefcase size={26} />
                </div>
                <h3>Las empresas producen y generan recursos</h3>
                <p>
                  Desarrollan actividad económica real, crean empleo y aportan
                  sostenibilidad financiera para impulsar nuevos proyectos.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 5. PRINCIPIOS ORGANIZACIONALES */}
        <section className="est-section est-principles-section">
          <div className="est-container">
            <div className="est-section-header">
              <span className="est-eyebrow">Fundamentos de Gestión</span>
              <h2>Principios Organizacionales</h2>
              <p className="est-lead">
                Los pilares que guían la toma de decisiones, la operación diaria
                y la relación entre todos los niveles de la organización.
              </p>
            </div>

            <div className="est-principles-grid">
              {PRINCIPIOS_ORGANIZACIONALES.map((principio) => {
                const IconComponent =
                  PRINCIPLE_ICONS[principio.icono] || Compass;
                return (
                  <div key={principio.id} className="principle-card">
                    <div className="principle-icon">
                      <IconComponent size={22} />
                    </div>
                    <h3>{principio.titulo}</h3>
                    <p>{principio.descripcion}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 6. SECCIÓN FINAL (CTA) */}
        <section className="est-cta-section">
          <div className="est-container est-cta-box">
            <h2>
              Una organización, múltiples capacidades, un propósito común.
            </h2>
            <p>
              Creemos que el desarrollo no se construye desde esfuerzos
              aislados. Se construye conectando capacidades, organizando
              recursos y creando oportunidades que puedan multiplicarse.
            </p>
            <Link to="/proyectos" className="est-cta-btn">
              <span>Conocer nuestros Proyectos</span>
              <ArrowRight size={19} />
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Estructura;
