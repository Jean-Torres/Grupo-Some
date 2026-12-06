import React, { useState, useMemo, useRef } from "react";
import ProjectsHero from "../sections/projects/ProjectHero";
import ProjectsIntroduction from "../sections/projects/ProjectIntroduction";
import ProjectsFilters from "../sections/projects/ProjectsFilters";
import ProjectsGrid from "../sections/projects/ProjectsGrid";
import StrategicVision from "../sections/projects/StrategicVision";
import ProjectsCallToAction from "../sections/projects/ProjectsCallToAction";
import { PROJECTS_DATA } from "../data/projects";
import "./ProjectsPage.css";

const ProjectsPage = () => {
  const [selectedSector, setSelectedSector] = useState("Todos");
  const [selectedStatus, setSelectedStatus] = useState("Todos");
  const [searchQuery, setSearchQuery] = useState("");

  const catalogRef = useRef(null);

  const handleExploreClick = () => {
    if (catalogRef.current) {
      catalogRef.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleResetFilters = () => {
    setSelectedSector("Todos");
    setSelectedStatus("Todos");
    setSearchQuery("");
  };

  const filteredProjects = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    return PROJECTS_DATA.filter((project) => {
      const matchesSector =
        selectedSector === "Todos" || project.sector === selectedSector;
      const matchesStatus =
        selectedStatus === "Todos" || project.estado === selectedStatus;
      const matchesSearch =
        normalizedQuery === "" ||
        project.nombre.toLowerCase().includes(normalizedQuery) ||
        project.descripcionBreve.toLowerCase().includes(normalizedQuery) ||
        project.sector.toLowerCase().includes(normalizedQuery);

      return matchesSector && matchesStatus && matchesSearch;
    });
  }, [selectedSector, selectedStatus, searchQuery]);

  return (
    <div className="projects-page">
      <main>
        <ProjectsHero onExploreClick={handleExploreClick} />

        <ProjectsIntroduction />

        <section
          ref={catalogRef}
          id="catalogo-proyectos"
          className="proj-catalog-section"
          aria-labelledby="catalog-heading"
        >
          <div className="proj-container">
            <div className="proj-catalog-header">
              <span className="proj-eyebrow">Portafolio de Iniciativas</span>
              <h2 id="catalog-heading">Catálogo de Proyectos</h2>
              <p>
                Explora las iniciativas productivas, tecnológicas y sociales en
                estructuración para el desarrollo de Zaragoza, Antioquia.
              </p>
            </div>

            <ProjectsFilters
              selectedSector={selectedSector}
              onSectorChange={setSelectedSector}
              selectedStatus={selectedStatus}
              onStatusChange={setSelectedStatus}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              onResetFilters={handleResetFilters}
              totalResults={filteredProjects.length}
              totalProjects={PROJECTS_DATA.length}
            />

            <ProjectsGrid
              projects={filteredProjects}
              onResetFilters={handleResetFilters}
            />
          </div>
        </section>

        <StrategicVision />

        <ProjectsCallToAction />
      </main>
    </div>
  );
};

export default ProjectsPage;
