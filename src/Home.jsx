
import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  return (
    <div className="home-page">

      {/* HERO */}
      <section className="home-hero">

        <div className="hero-left">
          <p className="hero-small-text">WELCOME TO YOUR GROCERY STORE</p>

          <h1 className="freshcart-title">
            FreshCart<span>.</span>
          </h1>

          <h2>Freshness delivered to your everyday life.</h2>

          <p className="hero-description">
            Shop fresh vegetables, quality non-veg products and
            delicious desserts — all in one place.
          </p>

          <Link to="/veg" className="hero-shop-btn">
            Explore Products →
          </Link>

          <div className="hero-points">
            <span>Fresh Selection</span>
            <span>Quality Products</span>
            <span>Easy Shopping</span>
          </div>
        </div>

        <div className="hero-right">
          <img
            src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1000&q=85"
            alt="Fresh groceries"
          />
        </div>

      </section>

      {/* CATEGORIES */}
      <section className="home-categories">

        <div className="home-section-heading">
          <p>EXPLORE FRESHCART</p>
          <h2>Shop by Category</h2>
          <span>Find everything you need for your kitchen.</span>
        </div>

        <div className="home-category-grid">

          <Link to="/veg" className="home-category-card">
            <img
              src="https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=700&q=85"
              alt="Vegetables"
            />
            <div className="home-category-info">
              <h3>Fresh Vegetables</h3>
              <p>Healthy choices for every day.</p>
              <span>Shop Now →</span>
            </div>
          </Link>

          <Link to="/nonveg" className="home-category-card">
            <img
              src="https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?auto=format&fit=crop&w=700&q=85"
              alt="Non vegetarian products"
            />
            <div className="home-category-info">
              <h3>Non-Veg</h3>
              <p>Quality products for your meals.</p>
              <span>Shop Now →</span>
            </div>
          </Link>

          <Link to="/desserts" className="home-category-card">
            <img
              src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=700&q=85"
              alt="Desserts"
            />
            <div className="home-category-info">
              <h3>Desserts</h3>
              <p>Make every moment sweeter.</p>
              <span>Shop Now →</span>
            </div>
          </Link>

        </div>
      </section>

      {/* ABOUT FRESHCART */}
      <section className="home-about">

        <div className="home-about-content">
          <p>WHY FRESHCART?</p>
          <h2>Your everyday shopping, made easier.</h2>
          <span>
            FreshCart brings your everyday grocery needs together
            in one simple and convenient shopping experience.
          </span>

          <Link to="/aboutus">Know More About Us →</Link>
        </div>

        <div className="home-about-box">
          <div>
            <h3>01</h3>
            <h4>Quality</h4>
            <p>Products selected with care.</p>
          </div>

          <div>
            <h3>02</h3>
            <h4>Convenience</h4>
            <p>Simple and easy product browsing.</p>
          </div>

          <div>
            <h3>03</h3>
            <h4>Variety</h4>
            <p>Different categories in one store.</p>
          </div>
        </div>

      </section>

      {/* FOOTER */}
      <footer className="home-footer">
        <h2>FreshCart<span>.</span></h2>
        <p>Fresh choices. Happy living.</p>
        <small>© 2026 FreshCart. All Rights Reserved.</small>
      </footer>

    </div>
  );
}

export default Home;
