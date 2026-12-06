import Reveal from "../../components/ui/Reveal";
import SectionHeading from "../../components/ui/SectionHeading";
import { Link } from "../../router/Router";
import { projects } from "../../data/site";
import { ArrowRight } from "../../components/icons";
import { asset } from "../../utils/asset";
import "./Projects.css";

function ProjectCard({ icon: Icon, title, text, image, href, delay }) {
  return (
    <Reveal as="li" delay={delay} className="project">
      <div className="project__media">
        <img
          src={asset(image)}
          alt=""
          width="800"
          height="600"
          loading="lazy"
          decoding="async"
        />
        <span className="project__badge">
          <Icon size={20} aria-hidden="true" />
        </span>
      </div>
      <div className="project__body">
        <h3 className="project__title">{title}</h3>
        <p className="project__text">{text}</p>
        <Link
          to={href}
          className="project__link"
          aria-label={`Conocer más sobre ${title}`}
        >
          Conocer más
          <ArrowRight size={17} aria-hidden="true" />
        </Link>
      </div>
    </Reveal>
  );
}

export default function Projects() {
  return (
    <section className="section projects" aria-labelledby="projects-title">
      <div className="container">
        <SectionHeading
          id="projects-title"
          eyebrow="Proyectos"
          title="Proyectos que construyen futuro"
          align="center"
        >
          Líneas de trabajo actuales y futuras de Grupo SOME, pensadas para
          generar recursos y abrir nuevas oportunidades.
        </SectionHeading>

        <ul className="projects__grid">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} {...project} delay={index * 100} />
          ))}
        </ul>
      </div>
    </section>
  );
}
