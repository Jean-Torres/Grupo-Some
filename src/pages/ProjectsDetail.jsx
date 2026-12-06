import React, { useEffect } from "react";
import {
  ArrowLeft,
  Tag,
  MapPin,
  CheckCircle2,
  Building2,
  Layers,
  Target,
  FileText,
  Sparkles,
  Image as ImageIcon,
  AlertCircle,
} from "lucide-react";
import { PROJECTS_DATA, STATUS_CONFIG } from "../data/projects";
import "./ProjectDetail.css";
import { Link, useRouter } from "../router/Router";
import { useParams } from "react-router-dom";

const ProjectDetails = () => {
  const { path } = useRouter();
  const slug = path.split("/").pop();

  const project = PROJECTS_DATA.find((p) => p.slug === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!project) {
    return (
      <div className="project-detail-page">
        <main className="proj-not-found">
          <div className="proj-container">
            <h1>Proyecto no encontrado</h1>
            <p>
              La iniciativa solicitada no está disponible en el portafolio
              actual.
            </p>
            <Link to="/proyectos" className="back-to-projects-btn">
              <ArrowLeft size={18} />
              <span>Volver al catálogo de proyectos</span>
            </Link>
          </div>
        </main>
      </div>
    );
  }

  const statusInfo = STATUS_CONFIG[project.estado] || {
    badgeClass: "status-planificacion",
    dotColor: "#d97706",
    note: "Estado pendiente de validación.",
  };

  return (
    <div className="project-detail-page">
      <main>
        <section className="detail-hero">
          <div className="proj-container">
            <Link to="/proyectos" className="detail-back-link">
              <ArrowLeft size={16} />
              <span>Volver a Proyectos</span>
            </Link>

            <div className="detail-hero-meta">
              <span className="detail-sector-chip">
                <Tag size={14} />
                <span>{project.sector}</span>
              </span>
              <span className={`project-status-badge ${statusInfo.badgeClass}`}>
                <span
                  className="status-dot"
                  style={{ backgroundColor: statusInfo.dotColor }}
                />
                <span>{project.estado}</span>
              </span>
              <span className="detail-territory-chip">
                <MapPin size={14} />
                <span>{project.territorio}</span>
              </span>
            </div>

            <h1 className="detail-main-title">{project.nombre}</h1>
            <p className="detail-lead">{project.descripcionBreve}</p>

            <div className="detail-validation-banner">
              <AlertCircle size={17} />
              <span>
                <strong>Nota institucional:</strong> {statusInfo.note} Esta
                ficha corresponde a una iniciativa en estructuración y no
                constituye una empresa constituida ni ejecutada.
              </span>
            </div>
          </div>
        </section>

        <section className="detail-content-section">
          <div className="proj-container detail-layout-grid">
            <div className="detail-main-column">
              <article className="detail-block">
                <div className="detail-block-header">
                  <FileText size={20} className="block-icon" />
                  <h2>1. Presentación</h2>
                </div>
                <p>{project.presentacion}</p>
              </article>

              <article className="detail-block">
                <div className="detail-block-header">
                  <Layers size={20} className="block-icon" />
                  <h2>2. Justificación</h2>
                </div>
                <p>{project.justificacion}</p>
              </article>

              <article className="detail-block">
                <div className="detail-block-header">
                  <Target size={20} className="block-icon" />
                  <h2>3. Objetivos</h2>
                </div>
                <ul className="detail-objectives-list">
                  {project.objetivos.map((obj, index) => (
                    <li key={index}>
                      <CheckCircle2 size={18} className="obj-check" />
                      <span>{obj}</span>
                    </li>
                  ))}
                </ul>
              </article>

              <article className="detail-block">
                <div className="detail-block-header">
                  <FileText size={20} className="block-icon" />
                  <h2>4. Descripción general</h2>
                </div>
                <p>{project.descripcionGeneral}</p>
              </article>

              <article className="detail-block">
                <div className="detail-block-header">
                  <Sparkles size={20} className="block-icon" />
                  <h2>7. Impacto esperado</h2>
                </div>
                <p>{project.impactoEsperado}</p>
              </article>

              <article className="detail-block">
                <div className="detail-block-header">
                  <ImageIcon size={20} className="block-icon" />
                  <h2>8. Galería de imágenes</h2>
                </div>
                <div className="detail-gallery-grid">
                  {project.galeria.map((item, idx) => (
                    <figure key={idx} className="detail-gallery-item">
                      <img src={item.url} alt={item.caption} loading="lazy" />
                      <figcaption>{item.caption}</figcaption>
                    </figure>
                  ))}
                </div>
              </article>
            </div>

            <aside className="detail-sidebar">
              <div className="sidebar-card">
                <span className="sidebar-label">5. Sector económico</span>
                <h3>{project.sector}</h3>
                <p>Territorio de desarrollo: {project.territorio}</p>
              </div>

              <div className="sidebar-card">
                <span className="sidebar-label">6. Etapa de desarrollo</span>
                <div className="sidebar-status-row">
                  <span
                    className="status-dot"
                    style={{ backgroundColor: statusInfo.dotColor }}
                  />
                  <strong>{project.estado}</strong>
                </div>
                <p className="sidebar-note">{statusInfo.note}</p>
              </div>

              <div className="sidebar-card sidebar-card-dark">
                <div className="sidebar-some-header">
                  <Building2 size={20} />
                  <span>9. Relación con Grupo SOME</span>
                </div>
                <p>{project.relacionGrupoSome}</p>
                <Link to="/estructura" className="sidebar-structure-link">
                  Ver estructura organizacional →
                </Link>
              </div>
            </aside>
          </div>
        </section>
      </main>
    </div>
  );
};

export default ProjectDetails;
