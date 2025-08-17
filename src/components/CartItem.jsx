import React from "react";

const CartItem = ({ item, onInc, onDec, onRemove }) => (
  <div className="cart-item">
    <img src={item.image} alt={item.name} />
    <div>
      <h4>{item.name}</h4>
      <p>Precio unitario: ${item.price}</p>
      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
        <button onClick={onDec}>-</button>
        <span>{item.quantity}</span>
        <button onClick={onInc}>+</button>
        <button onClick={onRemove} style={{ background: "#e53935", color: "#fff" }}>
          Eliminar
        </button>
      </div>
      <p>
        <strong>Total: ${item.price * item.quantity}</strong>
      </p>
    </div>
  </div>
);

export default CartItem;

