import Reveal from '../../components/ui/Reveal';
import SectionHeading from '../../components/ui/SectionHeading';
import { pillars } from '../../data/site';
import './Pillars.css';

export default function Pillars() {
  return (
    <section className="section section--paper pillars" aria-labelledby="pillars-title">
      <div className="container">
        <SectionHeading
          id="pillars-title"
          eyebrow="Nuestros pilares"
          title="Tres ideas que ordenan todo lo que hacemos"
          align="center"
        />

        <ul className="pillars__grid">
          {pillars.map(({ icon: Icon, title, text }, index) => (
            <Reveal as="li" key={title} delay={index * 120} className="pillar">
              <span className="pillar__index" aria-hidden="true">
                0{index + 1}
              </span>
              <span className="pillar__icon">
                <Icon size={28} aria-hidden="true" />
              </span>
              <h3 className="pillar__title">{title}</h3>
              <p className="pillar__text">{text}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
