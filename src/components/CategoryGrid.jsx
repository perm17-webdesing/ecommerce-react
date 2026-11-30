import { Link } from "react-router-dom";
import { categories } from "../data/categories";
import { products } from "../data/products";
import ProductArt from "./ProductArt";

// Un dibujo representativo por categoría
const ART_BY_CATEGORY = {
  celulares: "phone",
  computacion: "laptop",
  audio: "headphones",
  gaming: "controller",
  relojes: "watch",
  accesorios: "charger",
};

const CategoryGrid = () => (
  <section className="categories wrap" aria-labelledby="categories-title">
    <h2 id="categories-title" className="section-title">
      Categorías
    </h2>
    <ul className="categories__grid">
      {categories.map((cat) => {
        const count = products.filter((p) => p.category === cat.id).length;
        return (
          <li key={cat.id}>
            <Link
              to={`/categoria/${cat.id}`}
              className="category-tile"
              style={{ "--tint": cat.tint, "--band": cat.band }}
            >
              <ProductArt kind={ART_BY_CATEGORY[cat.id]} band={cat.band} />
              <span className="category-tile__name">{cat.name}</span>
              <span className="category-tile__count">
                {count} {count === 1 ? "producto" : "productos"}
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  </section>
);

export default CategoryGrid;
