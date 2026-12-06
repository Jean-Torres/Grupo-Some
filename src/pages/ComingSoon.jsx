import Button from "../components/ui/Button";
import { ArrowRight } from "../components/icons";
import "./ComingSoon.css";

// Página provisional para las secciones que aún no se han desarrollado.
export default function ComingSoon({ title = "Esta sección" }) {
  return (
    <section className="section coming">
      <div className="container coming__inner">
        <p className="eyebrow">En construcción</p>
        <h1 className="coming__title">{title}</h1>
        <p className="coming__text">
          Estamos preparando esta sección. Muy pronto estará disponible.
        </p>
        <Button to="/" icon={ArrowRight}>
          Volver al inicio
        </Button>
      </div>
    </section>
  );
}
