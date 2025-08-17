import React from "react";
import { useSelector, useDispatch } from "react-redux";
import CartItem from "../components/CartItem";
import { incrementQuantity, decrementQuantity, removeFromCart } from "../redux/cartSlice";

const CartPage = () => {
  const itemsObject = useSelector((state) => state.cart.items);
  const items = Object.values(itemsObject);
  const dispatch = useDispatch();

  // Total de plantas y costo total
  const totalCost = items.reduce(
    (acc, item) => acc + item.price * item.quantity, 
    0
  );

  return (
    <div>
      <h2>Carrito de compras</h2>
      <p>Total de plantas: <strong>{items.reduce((acc, item) => acc + item.quantity, 0)}</strong></p>
      <p>Total a pagar: <strong>${totalCost}</strong></p>
      {items.length === 0 ? (
        <p>El carrito está vacío</p>
      ) : (
        items.map((item) => (
          <CartItem 
            key={item.id}
            item={item}
            onInc={() => dispatch(incrementQuantity(item.id))}
            onDec={() => dispatch(decrementQuantity(item.id))}
            onRemove={() => dispatch(removeFromCart(item.id))}
          />
        ))
      )}
    </div>
  );
};

export default CartPage;

