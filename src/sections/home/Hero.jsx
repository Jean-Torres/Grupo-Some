import { asset } from "../../utils/asset";
import Button from "../../components/ui/Button";
import { ArrowRight } from "../../components/icons";
import "./Hero.css";

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <img
        className="hero__bg"
        src={asset("images/hero.svg")}
        alt=""
        width="1600"
        height="900"
        fetchPriority="high"
        decoding="async"
      />
      <div className="hero__overlay" aria-hidden="true" />

      <div className="container hero__content">
        <p className="hero__eyebrow hero__anim" style={{ "--delay": "100ms" }}>
          Organización y desarrollo empresarial
        </p>

        <h1
          className="hero__title hero__anim"
          id="hero-title"
          style={{ "--delay": "220ms" }}
        >
          Construimos empresas. <span>Impulsamos el desarrollo.</span>
        </h1>

        <p className="hero__subtitle hero__anim" style={{ "--delay": "380ms" }}>
          Un modelo de organización empresarial orientado a generar
          oportunidades, fortalecer la economía y construir un futuro sostenible
          para nuestras comunidades.
        </p>

        <div
          className="hero__actions hero__anim"
          style={{ "--delay": "540ms" }}
        >
          <Button to="/estructura" icon={ArrowRight}>
            Conoce nuestro modelo
          </Button>
          <Button to="/proyectos" variant="outline-light">
            Explora nuestros proyectos
          </Button>
        </div>
      </div>
    </section>
  );
}
