import { Link } from "react-router-dom";

const NotFound = () => (
  <section className="empty wrap">
    <h1 className="display">Esta página no existe</h1>
    <p>Puede que el producto ya no esté en el catálogo o que el enlace esté mal escrito.</p>
    <Link to="/" className="button button--primary">
      Ir al inicio
    </Link>
  </section>
);

export default NotFound;
