import React from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

const Header = () => {
  // Lee el total del carrito desde el store
  const cartCount = useSelector(state => state.cart.totalQuantity);

  return (
    <header>
      <nav>
        <Link to="/">Paradise Nursery</Link>
        <Link to="/products">Productos</Link>
        <Link to="/cart">
          🛒 Carrito ({cartCount})
        </Link>
      </nav>
    </header>
  );
};

export default Header;
