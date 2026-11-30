import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { createOrder } from "../services/api";
import { formatPrice } from "../utils/format";

const EMPTY_FORM = { name: "", email: "", emailConfirm: "", phone: "", delivery: "retiro" };

const validate = (form) => {
  const errors = {};
  if (form.name.trim().length < 3) errors.name = "Escribe tu nombre y apellido.";
  if (!/^\S+@\S+\.\S+$/.test(form.email)) errors.email = "Escribe un email válido, por ejemplo nombre@correo.com.";
  if (form.emailConfirm !== form.email) errors.emailConfirm = "Los dos emails tienen que coincidir.";
  if (form.phone.replace(/\D/g, "").length < 8) errors.phone = "Escribe un teléfono de al menos 8 dígitos.";
  return errors;
};

const Field = ({ id, label, error, ...props }) => (
  <div className={`field${error ? " field--error" : ""}`}>
    <label htmlFor={id}>{label}</label>
    <input
      id={id}
      name={id}
      aria-invalid={Boolean(error)}
      aria-describedby={error ? `${id}-error` : undefined}
      {...props}
    />
    {error && (
      <p className="field__error" id={`${id}-error`}>
        {error}
      </p>
    )}
  </div>
);

const Checkout = () => {
  const { cart, totalPrice, clearCart } = useCart();
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);
  const [order, setOrder] = useState(null);

  useEffect(() => {
    document.title = "Finalizar pedido · ohm.";
  }, []);

  const update = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      document.getElementById(Object.keys(found)[0])?.focus();
      return;
    }
    setSending(true);
    const created = await createOrder({
      buyer: { name: form.name.trim(), email: form.email, phone: form.phone },
      delivery: form.delivery,
      items: cart.map(({ id, name, price, quantity }) => ({ id, name, price, quantity })),
      total: totalPrice,
    });
    setOrder(created);
    clearCart();
    setSending(false);
    window.scrollTo(0, 0);
  };

  if (order) {
    return (
      <section className="confirmation wrap" aria-labelledby="confirm-title">
        <p className="confirmation__code">{order.id}</p>
        <h1 id="confirm-title" className="display">
          Pedido confirmado
        </h1>
        <p>
          Gracias, {order.buyer.name.split(" ")[0]}. Enviamos el detalle a <strong>{order.buyer.email}</strong>{" "}
          (es una demo: no se envía ningún correo ni se cobra nada).
        </p>
        <ul className="confirmation__items">
          {order.items.map((item) => (
            <li key={item.id}>
              <span>
                {item.quantity} × {item.name}
              </span>
              <span>{formatPrice(item.price * item.quantity)}</span>
            </li>
          ))}
          <li className="confirmation__total">
            <span>Total</span>
            <span>{formatPrice(order.total)}</span>
          </li>
        </ul>
        <p>Entrega: {order.delivery === "retiro" ? "retiro en el local" : "envío a domicilio (se coordina por teléfono)"}.</p>
        <Link to="/" className="button button--primary">
          Volver a la tienda
        </Link>
      </section>
    );
  }

  if (cart.length === 0) {
    return (
      <section className="empty wrap">
        <h1 className="display">No hay nada para pagar</h1>
        <p>Tu carrito está vacío. Agrega productos para hacer un pedido.</p>
        <Link to="/" className="button button--primary">
          Ver el catálogo
        </Link>
      </section>
    );
  }

  return (
    <section className="checkout wrap" aria-labelledby="checkout-title">
      <h1 id="checkout-title" className="display">
        Finalizar pedido
      </h1>

      <div className="checkout__layout">
        <form className="checkout__form" onSubmit={handleSubmit} noValidate>
          <fieldset>
            <legend>Tus datos</legend>
            <Field id="name" label="Nombre y apellido" autoComplete="name" value={form.name} onChange={update} error={errors.name} />
            <Field id="email" label="Email" type="email" autoComplete="email" value={form.email} onChange={update} error={errors.email} />
            <Field
              id="emailConfirm"
              label="Repite tu email"
              type="email"
              autoComplete="email"
              value={form.emailConfirm}
              onChange={update}
              error={errors.emailConfirm}
            />
            <Field id="phone" label="Teléfono" type="tel" autoComplete="tel" value={form.phone} onChange={update} error={errors.phone} />
          </fieldset>

          <fieldset className="delivery">
            <legend>Entrega</legend>
            <label className="choice">
              <input type="radio" name="delivery" value="retiro" checked={form.delivery === "retiro"} onChange={update} />
              <span>Retiro en el local</span>
            </label>
            <label className="choice">
              <input type="radio" name="delivery" value="envio" checked={form.delivery === "envio"} onChange={update} />
              <span>Envío a domicilio (se coordina por teléfono)</span>
            </label>
          </fieldset>

          <button type="submit" className="button button--primary button--block" disabled={sending}>
            {sending ? "Confirmando pedido…" : `Confirmar pedido por ${formatPrice(totalPrice)}`}
          </button>
        </form>

        <aside className="summary" aria-labelledby="checkout-summary">
          <h2 id="checkout-summary" className="summary__title">
            Tu pedido
          </h2>
          <ul className="summary__items">
            {cart.map((item) => (
              <li key={item.id}>
                <span>
                  {item.quantity} × {item.name}
                </span>
                <span>{formatPrice(item.price * item.quantity)}</span>
              </li>
            ))}
          </ul>
          <dl>
            <div className="summary__total">
              <dt>Total</dt>
              <dd>{formatPrice(totalPrice)}</dd>
            </div>
          </dl>
          <Link to="/carrito" className="link-button">
            Editar carrito
          </Link>
        </aside>
      </div>
    </section>
  );
};

export default Checkout;
