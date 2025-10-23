import React from "react";
import "./Products.css";

// Replace these with your actual image imports
import p1 from "../assets/p1.jpg";
import p2 from "../assets/p2.jpg";
import p3 from "../assets/p3.jpg";
import p4 from "../assets/p4.jpg";

function Products() {
  const productList = [
    {
      name: "Titis Cure (Anti Mastitis Cream)",
      description: "Effective cream for treating mastitis in cattle.",
      image: p1,
    },
    {
      name: "Patanjali Feed Supplements",
      description: "High-quality feed supplements to enhance cattle health.",
      image: p2,
    },
    {
      name: "YakritaMrit (Liver Tonic)",
      description: "Liver tonic to improve liver function and immunity.",
      image: p3,
    },
    {
      name: "Garbhanjali",
      description: "Special supplement for pregnant cows to boost health.",
      image: p4,
    },
  ];

  return (
    <div className="products">
      <h2>Our Products</h2>
      <div className="product-cards">
        {productList.map((product, index) => (
          <div key={index} className="product-card">
            <img src={product.image} alt={product.name} />
            <h3>{product.name}</h3>
            <p>{product.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;
