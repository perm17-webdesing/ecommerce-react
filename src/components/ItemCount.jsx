import { useState } from "react";

const ItemCount = ({ stock, initial = 1, onAdd }) => {
  const [count, setCount] = useState(Math.min(initial, stock));

  return (
    <div className="item-count">
      <div className="stepper" role="group" aria-label="Cantidad">
        <button
          type="button"
          onClick={() => setCount((c) => c - 1)}
          disabled={count <= 1}
          aria-label="Quitar una unidad"
        >
          −
        </button>
        <output aria-live="polite">{count}</output>
        <button
          type="button"
          onClick={() => setCount((c) => c + 1)}
          disabled={count >= stock}
          aria-label="Sumar una unidad"
        >
          +
        </button>
      </div>
      <button type="button" className="button button--primary" onClick={() => onAdd(count)}>
        Agregar al carrito
      </button>
    </div>
  );
};

export default ItemCount;
