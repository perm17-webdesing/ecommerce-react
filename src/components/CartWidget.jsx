import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

const CartWidget = () => {
  const { totalUnits } = useCart();
  const label = totalUnits === 1 ? "1 producto" : `${totalUnits} productos`;

  return (
    <Link to="/carrito" className="cart-widget" aria-label={`Carrito: ${label}`}>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M3 4h2.2l2.3 11h10.8l2-8H6.4" />
        <circle cx="9.5" cy="19.5" r="1.5" />
        <circle cx="17" cy="19.5" r="1.5" />
      </svg>
      <span>Carrito</span>
      <span className="cart-widget__count" aria-live="polite">
        {totalUnits}
      </span>
    </Link>
  );
};

export default CartWidget;
