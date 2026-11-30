import { Link } from "react-router-dom";
import { getCategory } from "../data/categories";
import { formatPrice } from "../utils/format";
import ProductArt from "./ProductArt";

const Item = ({ product }) => {
  const cat = getCategory(product.category);
  const soldOut = product.stock === 0;

  return (
    <Link
      to={`/producto/${product.id}`}
      className={`product-card${soldOut ? " product-card--soldout" : ""}`}
      style={{ "--tint": cat.tint, "--band": cat.band }}
    >
      <div className="product-card__media">
        <ProductArt kind={product.art} band={cat.band} />
        {soldOut && <span className="badge badge--soldout">Sin stock</span>}
        {!soldOut && product.stock <= 5 && (
          <span className="badge">
            {product.stock === 1 ? "Queda 1" : `Quedan ${product.stock}`}
          </span>
        )}
      </div>
      <h3 className="product-card__name">{product.name}</h3>
      <p className="product-card__summary">{product.summary}</p>
      <p className="product-card__price">{formatPrice(product.price)}</p>
    </Link>
  );
};

export default Item;
