import React from "react";
import { useSelector, useDispatch } from "react-redux";
import PlantCard from "../components/PlantCard";
import { addToCart } from "../redux/cartSlice";

const ProductsPage = () => {
  const products = useSelector((state) => state.products);
  const dispatch = useDispatch();

  const handleAddToCart = (plant) => {
    dispatch(addToCart(plant));
  };

  // Extrae categorías únicas
  const categories = [...new Set(products.map((p) => p.category))];

  return (
    <div>
      <h2>Nuestras Plantas</h2>
      {categories.map((category) => (
  <div key={category}>
    <h3 className="category-title">{category}</h3>
    <div
      style={{
        display: "flex",
        gap: "22px",
        flexWrap: "wrap",
        marginBottom: "15px",
        justifyContent: "center"
      }}
    >
      {products
        .filter((plant) => plant.category === category)
        .map((plant) => (
          <PlantCard
            key={plant.id}
            plant={plant}
            onAdd={handleAddToCart}
          />
        ))}
    </div>
  </div>
))}
    </div>
  );
};

export default ProductsPage;


  

