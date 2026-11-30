import { Link } from "react-router-dom";
import { products } from "../data/products";
import { getCategory } from "../data/categories";
import { formatPrice } from "../utils/format";
import ProductArt from "./ProductArt";

const Hero = () => {
  const featured = products.find((p) => p.featured) ?? products[0];
  const cat = getCategory(featured.category);

  return (
    <section className="hero wrap" aria-labelledby="hero-title">
      <div className="hero__copy">
        <h1 id="hero-title" className="hero__title">
          Tecnología para todos los días.
        </h1>
        <p className="hero__lead">
          Celulares, notebooks, audio, gaming y accesorios. Elige, compara las especificaciones y arma tu pedido en
          minutos.
        </p>
      </div>

      <Link
        to={`/producto/${featured.id}`}
        className="hero__feature"
        style={{ "--tint": cat.tint, "--band": cat.band }}
      >
        <ProductArt kind={featured.art} band={cat.band} className="hero__art" />
        <span className="hero__tag">Destacado</span>
        <span className="hero__name">{featured.name}</span>
        <span className="hero__summary">{featured.summary}</span>
        <span className="hero__price">{formatPrice(featured.price)}</span>
        <span className="button button--primary hero__cta">Ver el Nova 8</span>
      </Link>
    </section>
  );
};

export default Hero;
