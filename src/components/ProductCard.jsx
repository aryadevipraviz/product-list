import React from "react";

const ProductCard = ({ product }) => {
  return (
    <div style={{ border: "1px solid #ccc", padding: "10px", borderRadius: "5px" }}>
      <img src={product.image} alt={product.name} width="100%" />
      <h3>{product.name}</h3>
      <p>₹{product.price}</p>
      <p>{product.category}</p>
      <p>⭐ {product.rating}</p>

      <button onClick={() => console.log(product.name)}>
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;