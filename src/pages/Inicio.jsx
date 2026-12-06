import React from "react";
import HomeHero from "../sections/inicio/HomeHero";
import HomePresentation from "../sections/inicio/HomePresentation";
import HomePillars from "../sections/inicio/HomePillars";
import HomeProjectsPreview from "../sections/inicio/HomeProjectsPreview";
import HomeVision from "../sections/inicio/HomeVision";
import "./Inicio.css";

const Inicio = () => {
  return (
    <div className="home-page">
      <main>
        <HomeHero />
        <HomePresentation />
        <HomePillars />
        <HomeProjectsPreview />
        <HomeVision />
      </main>
    </div>
  );
};

export default Inicio;
