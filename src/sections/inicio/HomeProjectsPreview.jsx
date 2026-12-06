import React from "react";
import { ArrowRight } from "lucide-react";
import { HOME_PROJECTS_PREVIEW } from "../../data/homeData";
import "./HomeProjectsPreview.css";
import { Link } from "../../router/Router";

const HomeProjectsPreview = () => {
  return (
    <section
      className="home-section home-projects-section"
      aria-labelledby="home-proj-heading"
    >
      <div className="home-container">
        <div className="home-header-center">
          <span className="home-eyebrow">{HOME_PROJECTS_PREVIEW.eyebrow}</span>
          <h2 id="home-proj-heading">{HOME_PROJECTS_PREVIEW.title}</h2>
        </div>

        <div className="home-projects-grid">
          {HOME_PROJECTS_PREVIEW.items.map((proj) => (
            <article key={proj.id} className="home-project-card">
              <div className="home-project-img-wrap">
                <img src={proj.imageUrl} alt={proj.imageAlt} loading="lazy" />
              </div>
              <div className="home-project-body">
                <h3>{proj.titulo}</h3>
                <p>{proj.descripcion}</p>
                <Link
                  to={`/proyectos/${proj.slug}`}
                  className="home-project-link"
                >
                  <span>Conocer más</span>
                  <ArrowRight size={16} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HomeProjectsPreview;
