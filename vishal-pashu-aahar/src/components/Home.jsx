import React from "react";
import "./Home.css";
import image from "../assets/image.png";


function Home() {
  return (
    <section className="home" id="home">
      <div className="home-content">
        <h1>Welcome to Vishal Pashu Aahar</h1>
        <p>
          At <strong>Vishal Pashu Aahar</strong>, we are committed to providing
          high-quality cattle feed designed to improve animal health and enhance
          milk productivity. Our mission is to empower farmers with reliable and
          nutritious feed options that ensure strong and healthy livestock.
        </p>
        <p>
          Visit us to explore our wide range of balanced feed products trusted by
          hundreds of farmers. Quality, nutrition, and care — all under one roof!
        </p>
        <a href="#products" className="home-btn">Explore Products</a>
      </div>

      <div className="home-image">
        <img src={image} alt="Vishal Pashu Aahar Shop" />
      </div>
    </section>
  );
}

export default Home;
