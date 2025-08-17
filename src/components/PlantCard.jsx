import React from "react";

const PlantCard = ({ plant, onAdd }) => (
    <div className="plant-card">
      <img src={plant.image} alt={plant.name} />
      <h3>{plant.name}</h3>
      <p>${plant.price}</p>
      <button onClick={() => onAdd(plant)}>Agregar al carrito</button>
    </div>
  );
  
  export default PlantCard;
