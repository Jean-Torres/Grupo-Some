import React from "react";
import { FolderSearch } from "lucide-react";
import ProjectCard from "./ProjectsCard";
import "./ProjectsGrid.css";

const ProjectsGrid = ({ projects, onResetFilters }) => {
  if (projects.length === 0) {
    return (
      <div className="proj-empty-state" role="status">
        <div className="empty-state-icon">
          <FolderSearch size={34} />
        </div>
        <h3>No se encontraron proyectos con los filtros seleccionados</h3>
        <p>
          Intenta modificar los criterios de búsqueda por sector, etapa de
          desarrollo o palabra clave.
        </p>
        <button
          type="button"
          className="empty-state-btn"
          onClick={onResetFilters}
        >
          Ver todos los proyectos
        </button>
      </div>
    );
  }

  return (
    <div className="proj-cards-grid">
      {projects.map((project) => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </div>
  );
};

export default ProjectsGrid;
