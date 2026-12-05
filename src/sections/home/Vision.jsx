import Reveal from '../../components/ui/Reveal';
import { asset } from '../../utils/asset';
import './Vision.css';

export default function Vision() {
  return (
    <section className="section section--dark vision" aria-labelledby="vision-title">
      <div className="container vision__grid">
        <Reveal className="vision__text">
          <p className="eyebrow vision__eyebrow" id="vision-title">
            Nuestra visión
          </p>
          <blockquote className="vision__quote">
            <p>
              El desarrollo no debe depender de una sola fuente de riqueza, sino de nuestra capacidad para construir
              nuevas oportunidades.
            </p>
          </blockquote>
        </Reveal>

        <Reveal delay={150} className="vision__media">
          <img
            src={asset('images/vision.svg')}
            alt="Ilustración de una comunidad, sus viviendas, cultivos y empresas creciendo bajo un amanecer"
            width="900"
            height="1000"
            loading="lazy"
            decoding="async"
          />
        </Reveal>
      </div>
    </section>
  );
}
