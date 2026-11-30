import Item from "./Item";

const SKELETONS = 8;

const ItemList = ({ products, loading }) => {
  if (loading) {
    return (
      <ul className="product-grid" aria-hidden="true">
        {Array.from({ length: SKELETONS }).map((_, i) => (
          <li key={i} className="product-card product-card--skeleton">
            <div className="product-card__media" />
            <div className="skeleton-line" />
            <div className="skeleton-line skeleton-line--short" />
          </li>
        ))}
      </ul>
    );
  }

  return (
    <ul className="product-grid">
      {products.map((product) => (
        <li key={product.id}>
          <Item product={product} />
        </li>
      ))}
    </ul>
  );
};

export default ItemList;
