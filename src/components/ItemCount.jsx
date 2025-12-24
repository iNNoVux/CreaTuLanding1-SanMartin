import { useState } from "react";

const ItemCount = ({ stock, initial = 1, onAdd }) => {
  const [count, setCount] = useState(initial);

  const dec = () => setCount((c) => Math.max(1, c - 1));
  const inc = () => setCount((c) => Math.min(stock, c + 1));

  return (
    <div style={{ marginTop: "14px", borderTop: "1px solid #eee", paddingTop: "14px" }}>
      <p style={{ margin: "0 0 8px" }}>
        <b>Stock:</b> {stock}
      </p>

      <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
        <button onClick={dec}>-</button>
        <span>{count}</span>
        <button onClick={inc}>+</button>
        <button onClick={() => onAdd(count)} disabled={stock === 0}>
          Agregar al carrito
        </button>
      </div>
    </div>
  );
};

export default ItemCount;
