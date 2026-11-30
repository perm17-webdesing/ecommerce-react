import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { getCategory } from "../data/categories";
import { formatPrice } from "../utils/format";
import ItemCount from "./ItemCount";
import ProductArt from "./ProductArt";

const ItemDetail = ({ product }) => {
  const { addItem, quantityOf } = useCart();
  const [added, setAdded] = useState(0);
  const cat = getCategory(product.category);

  const inCart = quantityOf(product.id);
  const available = product.stock - inCart;

  const handleAdd = (quantity) => {
    addItem(product, quantity);
    setAdded(quantity);
  };

  return (
    <article className="detail wrap" style={{ "--tint": cat.tint, "--band": cat.band }}>
      <div className="detail__media">
        <ProductArt kind={product.art} band={cat.band} label={product.name} />
      </div>

      <div className="detail__info">
        <nav className="breadcrumb" aria-label="Ruta de navegación">
          <Link to="/">Inicio</Link>
          <span aria-hidden="true">/</span>
          <Link to={`/categoria/${cat.id}`}>{cat.name}</Link>
        </nav>

        <h1 className="detail__name">{product.name}</h1>
        <p className="detail__price">{formatPrice(product.price)}</p>
        <p className="detail__description">{product.description}</p>

        <div className="detail__buy">
          {added > 0 ? (
            <div className="added" role="status">
              <p>
                {added === 1 ? "Agregaste 1 unidad" : `Agregaste ${added} unidades`} al carrito.
              </p>
              <div className="added__actions">
                <Link to="/carrito" className="button button--primary">
                  Ir al carrito
                </Link>
                <Link to={`/categoria/${cat.id}`} className="button button--ghost">
                  Seguir comprando
                </Link>
              </div>
            </div>
          ) : product.stock === 0 ? (
            <p className="stock-note stock-note--out">Sin stock por el momento.</p>
          ) : available === 0 ? (
            <div className="added">
              <p>Ya tienes en el carrito todo el stock disponible ({product.stock}).</p>
              <Link to="/carrito" className="button button--primary">
                Ir al carrito
              </Link>
            </div>
          ) : (
            <ItemCount stock={available} onAdd={handleAdd} />
          )}

          {available > 0 && added === 0 && (
            <p className="stock-note">
              {inCart > 0
                ? `Ya tienes ${inCart} en el carrito. Puedes sumar ${available === 1 ? "1 unidad más" : `${available} más`}.`
                : product.stock <= 5
                  ? `Últimas ${product.stock} unidades.`
                  : `${product.stock} unidades disponibles.`}
            </p>
          )}
        </div>

        <section className="specs" aria-labelledby="specs-title">
          <h2 id="specs-title" className="specs__title">
            Especificaciones
          </h2>
          <dl>
            {Object.entries(product.specs).map(([key, value]) => (
              <div key={key} className="specs__row">
                <dt>{key}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </article>
  );
};

export default ItemDetail;
