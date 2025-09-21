import React, { use, useState } from "react";
import Plant from "../Plant/Plant";

const Plants = ({ plantsPromise }) => {
  const plantsData = use(plantsPromise);
  const plants = plantsData.plants;
  // console.log(plants);

  const [cart, setCart] = useState([]);

  const handleAddToCart = (plant) =>{
    const newCart = [...cart, plant];
    setCart(newCart);
  }

  return (
    <div>
      <h1>Total Plants: {plants.length}</h1>
      <h1>Add To Cart: {cart.length}</h1>
      <div className="grid grid-cols-3 gap-5">
        {plants.map((plant) => (
          <Plant 
          key={plant.id} 
          plant={plant}
          handleAddToCart = {handleAddToCart}
          >

          </Plant>
        ))}
      </div>
    </div>
  );
};

export default Plants;
