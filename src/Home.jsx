
import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";

const categories = [
  {
    id: 1,
    name: "Vegetables",
    description: "Fresh vegetables for everyday cooking.",
    image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=600",
    link: "/veg",
  },
  {
    id: 2,
    name: "Non-Veg",
    description: "Quality meat and seafood selections.",
    image: "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=600",
    link: "/nonveg",
  },
  {
    id: 3,
    name: "Desserts",
    description: "Sweet treats for every occasion.",
    image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=600",
    link: "/desserts",
  },
];

function Home() {
  return (
    <main className="home-page">

      {/* Hero Section */}
      <section className="home-hero">
        <div className="home-hero-content">
          <span className="home-label">WELCOME TO FRESHCART</span>

          <h1>
            Fresh choices.
            <span> Everyday living.</span>
          </h1>

          <p>
            Discover fresh groceries, quality products and delicious
            treats — all in one place.
          </p>

          <Link to="/veg" className="home-button">
            Explore Products →
          </Link>
        </div>

        <div className="home-hero-image">
          <img
            src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=1000"
            alt="Fresh vegetables and groceries"
          />
        </div>
      </section>

      {/* Categories Section */}
      <section className="home-categories">
        <div className="home-section-heading">
          <div>
            <span className="home-label">SHOP BY CATEGORY</span>
            <h2>Explore our collection</h2>
          </div>

          <p>Everything you need, all in one place.</p>
        </div>

        <div className="home-category-grid">
          {categories.map((category) => (
            <Link
              to={category.link}
              className="home-category-card"
              key={category.id}
            >
              <img src={category.image} alt={category.name} />

              <div className="home-card-content">
                <h3>{category.name}</h3>
                <p>{category.description}</p>
                <span>Explore →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section className="home-about">
        <div>
          <span className="home-label">ABOUT FRESHCART</span>
          <h2>Simple shopping. Better choices.</h2>
        </div>

        <p>
          FreshCart brings together everyday groceries and quality
          products in a convenient shopping experience. Find what
          you need and enjoy a simpler way to shop.
        </p>

        <Link to="/aboutus" className="home-about-link">
          Learn more about us →
        </Link>
      </section>

      {/* Footer */}
      <footer className="home-footer">
        <div>
          <h2>FreshCart<span>.</span></h2>
          <p>Freshness made simple.</p>
        </div>

        <div className="home-footer-links">
          <Link to="/home">Home</Link>
          <Link to="/veg">Vegetables</Link>
          <Link to="/nonveg">Non-Veg</Link>
          <Link to="/desserts">Desserts</Link>
          <Link to="/aboutus">About Us</Link>
        </div>

        <p className="home-copyright">
          © 2026 FreshCart. All rights reserved.
        </p>
      </footer>

    </main>
  );
}

export default Home;
