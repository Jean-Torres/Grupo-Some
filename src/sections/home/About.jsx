import Reveal from '../../components/ui/Reveal';
import SectionHeading from '../../components/ui/SectionHeading';
import ConnectionDiagram from './ConnectionDiagram';
import './About.css';

export default function About() {
  return (
    <section className="section about" aria-labelledby="about-title">
      <div className="container about__grid">
        <div className="about__text">
          <SectionHeading id="about-title" eyebrow="Presentación" title="¿Qué es Grupo SOME?" />

          <Reveal delay={120} className="about__body">
            <p>
              Grupo SOME es una iniciativa de organización y desarrollo empresarial que busca crear empresas capaces de
              generar recursos, impulsar nuevas industrias y financiar proyectos que contribuyan al bienestar
              colectivo.
            </p>
            <p>
              Nuestro propósito no se limita al crecimiento de una empresa individual: buscamos construir un sistema de
              cooperación y desarrollo donde cada proyecto pueda contribuir al nacimiento de nuevas oportunidades.
            </p>
          </Reveal>
        </div>

        <Reveal delay={200} className="about__visual">
          <ConnectionDiagram />
        </Reveal>
      </div>
    </section>
  );
}
