import React, { useEffect } from "react";
import "./About.css";

function About() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll(".about-content").forEach((el) => {
      observer.observe(el);
    });
  }, []);

  return (
    <div className="about">
      <h2 className="about-content">About Us</h2>
      <p className="about-content">
        At <strong>Vishal Pashu Aahar</strong>, we are passionate about delivering
        nutritious, high-quality cattle feed that promotes healthier livestock and
        maximizes productivity. Our commitment to quality ensures that farmers receive
        only the best products for their animals, enhancing growth, milk yield, and
        overall well-being.
      </p>
      <p className="about-content">
        With years of expertise and a focus on sustainability, we source premium
        ingredients and maintain strict quality checks. Our mission is to support
        farmers in achieving better livestock management while fostering a healthy
        and productive environment for their animals.
      </p>
    </div>
  );
}

export default About;
