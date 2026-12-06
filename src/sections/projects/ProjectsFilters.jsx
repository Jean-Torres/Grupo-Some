import React from "react";
import { Search, Filter, RotateCcw, Info } from "lucide-react";
import {
  PROJECT_SECTORS,
  PROJECT_STATUSES,
  STATUS_CONFIG,
} from "../../data/projects";
import "./ProjectsFilters.css";

const ProjectsFilters = ({
  selectedSector,
  onSectorChange,
  selectedStatus,
  onStatusChange,
  searchQuery,
  onSearchChange,
  onResetFilters,
  totalResults,
  totalProjects,
}) => {
  const hasActiveFilters =
    selectedSector !== "Todos" ||
    selectedStatus !== "Todos" ||
    searchQuery.trim() !== "";

  return (
    <div
      className="proj-filters-wrapper"
      role="region"
      aria-label="Filtros y búsqueda de proyectos"
    >
      <div className="proj-status-disclaimer">
        <Info size={16} />
        <span>
          <strong>Transparencia institucional:</strong> Los proyectos
          presentados son iniciativas en estructuración y no empresas
          constituidas. Sus estados corresponden a{" "}
          <strong>categorías de referencia editables</strong> pendientes de
          validación formal.
        </span>
      </div>

      <div className="proj-search-bar-row">
        <div className="proj-search-input-box">
          <Search size={18} className="search-icon" aria-hidden="true" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Buscar proyecto por nombre o descripción..."
            aria-label="Buscar proyecto por nombre o descripción"
          />
        </div>

        <div className="proj-results-meta">
          <span className="results-count">
            Mostrando <strong>{totalResults}</strong> de {totalProjects}{" "}
            iniciativas
          </span>
          {hasActiveFilters && (
            <button
              type="button"
              className="proj-reset-btn"
              onClick={onResetFilters}
            >
              <RotateCcw size={14} />
              <span>Limpiar filtros</span>
            </button>
          )}
        </div>
      </div>

      <div className="proj-filter-group">
        <div className="filter-group-label">
          <Filter size={15} />
          <span>Filtrar por sector económico:</span>
        </div>
        <div
          className="filter-pills-row"
          role="group"
          aria-label="Filtrar por sector"
        >
          {PROJECT_SECTORS.map((sector) => {
            const isActive = selectedSector === sector;
            return (
              <button
                key={sector}
                type="button"
                aria-pressed={isActive}
                className={`filter-pill ${isActive ? "is-active" : ""}`}
                onClick={() => onSectorChange(sector)}
              >
                {sector}
              </button>
            );
          })}
        </div>
      </div>

      <div className="proj-filter-group">
        <div className="filter-group-label">
          <span>Filtrar por etapa / estado:</span>
        </div>
        <div
          className="filter-pills-row"
          role="group"
          aria-label="Filtrar por estado"
        >
          {PROJECT_STATUSES.map((status) => {
            const isActive = selectedStatus === status;
            const statusMeta = STATUS_CONFIG[status];
            return (
              <button
                key={status}
                type="button"
                aria-pressed={isActive}
                className={`filter-pill status-pill ${isActive ? "is-active" : ""}`}
                onClick={() => onStatusChange(status)}
              >
                {statusMeta && (
                  <span
                    className="status-pill-dot"
                    style={{
                      backgroundColor: isActive
                        ? "#ffffff"
                        : statusMeta.dotColor,
                    }}
                  />
                )}
                <span>{status === "Finalizado" ? "Finalizados" : status}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ProjectsFilters;
