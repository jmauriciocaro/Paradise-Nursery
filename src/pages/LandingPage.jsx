import React from "react";
import { Link } from "react-router-dom";

const LandingPage = () => (
  <div className="landing">
    <h1>Paradise Nursery</h1>
    <p>Bienvenido a la mejor tienda de plantas de interior. ¡Dale vida a tu hogar!</p>
    <Link to="/products">
      <button>Get Started</button>
    </Link>
  </div>
);

export default LandingPage;
