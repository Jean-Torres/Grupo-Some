import React from "react";
import { ArrowRight, Tag, MapPin } from "lucide-react";
import { STATUS_CONFIG } from "../../data/projects";
import "./ProjectsCard.css";
import { Link } from "../../router/Router";

const ProjectCard = ({ project }) => {
  const statusInfo = STATUS_CONFIG[project.estado] || {
    badgeClass: "status-planificacion",
    dotColor: "#d97706",
  };

  return (
    <article className="project-card">
      <div className="project-card-media">
        <img
          src={project.imagenPrincipal}
          alt={`Representación ilustrativa de ${project.nombre}`}
          loading="lazy"
        />
        <div className="project-card-badges">
          <span className="project-sector-badge">
            <Tag size={13} />
            <span>{project.sector}</span>
          </span>
          <span className={`project-status-badge ${statusInfo.badgeClass}`}>
            <span
              className="status-dot"
              style={{ backgroundColor: statusInfo.dotColor }}
            />
            <span>{project.estado}</span>
          </span>
        </div>
      </div>

      <div className="project-card-body">
        <div className="project-card-territory">
          <MapPin size={13} />
          <span>{project.territorio}</span>
        </div>

        <h3 className="project-card-title">{project.nombre}</h3>

        <p className="project-card-desc">{project.descripcionBreve}</p>

        {project.esEjemploEditable && (
          <div className="project-editable-tag">
            Iniciativa de referencia · Estado sujeto a validación
          </div>
        )}

        <div className="project-card-footer">
          <Link
            to={`/proyectos/${project.slug}`}
            className="project-card-btn"
            aria-label={`Conocer proyecto ${project.nombre}`}
          >
            <span>Conocer proyecto</span>
            <ArrowRight size={17} />
          </Link>
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;
