import React from "react";

const Plant = ({ plant, handleAddToCart }) => {
    const {image, name, price} = plant;

  return (
    <div className="bg-white space-y-3 p-5 rounded-lg hover:text-white hover:bg-gray-400 hover:shadow-2xl">
      <img className="h-100 w-100 rounded-lg" src={image} alt="" />
      <h1>{name}</h1>
      <h2>Price: {price} Taka</h2>
      <p className="text-3xl">Remaining: {price > 1000 ? price - 1000 : price - 250 } Pcs</p>
      <button onClick={()=>{handleAddToCart(plant)}}>Buy Now</button>
    </div>
  );
};

export default Plant;
