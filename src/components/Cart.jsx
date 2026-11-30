import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { getCategory } from "../data/categories";
import { formatPrice } from "../utils/format";
import ProductArt from "./ProductArt";

const Cart = () => {
  const { cart, totalUnits, totalPrice, setQuantity, removeItem, clearCart } = useCart();

  useEffect(() => {
    document.title = "Carrito · ohm.";
  }, []);

  if (cart.length === 0) {
    return (
      <section className="empty wrap">
        <h1 className="display">Tu carrito está vacío</h1>
        <p>Agrega productos desde el catálogo y vuelve aquí para terminar tu pedido.</p>
        <Link to="/" className="button button--primary">
          Ver el catálogo
        </Link>
      </section>
    );
  }

  return (
    <section className="cart wrap" aria-labelledby="cart-title">
      <div className="cart__head">
        <h1 id="cart-title" className="display">
          Carrito
        </h1>
        <button type="button" className="link-button" onClick={clearCart}>
          Vaciar carrito
        </button>
      </div>

      <div className="cart__layout">
        <ul className="cart__items">
          {cart.map((item) => {
            const cat = getCategory(item.category);
            return (
              <li key={item.id} className="cart-item" style={{ "--tint": cat.tint }}>
                <Link to={`/producto/${item.id}`} className="cart-item__media" tabIndex="-1" aria-hidden="true">
                  <ProductArt kind={item.art} band={cat.band} />
                </Link>
                <div className="cart-item__info">
                  <Link to={`/producto/${item.id}`} className="cart-item__name">
                    {item.name}
                  </Link>
                  <p className="cart-item__unit">{formatPrice(item.price)} c/u</p>
                </div>
                <div className="stepper stepper--small" role="group" aria-label={`Cantidad de ${item.name}`}>
                  <button
                    type="button"
                    onClick={() => setQuantity(item.id, item.quantity - 1)}
                    disabled={item.quantity <= 1}
                    aria-label="Quitar una unidad"
                  >
                    −
                  </button>
                  <output>{item.quantity}</output>
                  <button
                    type="button"
                    onClick={() => setQuantity(item.id, item.quantity + 1)}
                    disabled={item.quantity >= item.stock}
                    aria-label="Sumar una unidad"
                  >
                    +
                  </button>
                </div>
                <p className="cart-item__subtotal">{formatPrice(item.price * item.quantity)}</p>
                <button
                  type="button"
                  className="cart-item__remove"
                  onClick={() => removeItem(item.id)}
                  aria-label={`Quitar ${item.name} del carrito`}
                >
                  Quitar
                </button>
              </li>
            );
          })}
        </ul>

        <aside className="summary" aria-labelledby="summary-title">
          <h2 id="summary-title" className="summary__title">
            Resumen
          </h2>
          <dl>
            <div>
              <dt>Productos</dt>
              <dd>{totalUnits}</dd>
            </div>
            <div className="summary__total">
              <dt>Total</dt>
              <dd>{formatPrice(totalPrice)}</dd>
            </div>
          </dl>
          <Link to="/checkout" className="button button--primary button--block">
            Continuar con el pedido
          </Link>
          <Link to="/" className="button button--ghost button--block">
            Seguir comprando
          </Link>
        </aside>
      </div>
    </section>
  );
};

export default Cart;
