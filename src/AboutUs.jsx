
import React from "react";
import "./AboutUs.css";
import { Link } from "react-router-dom";

function AboutUs() {
  return (
    <div className="about-page">

      {/* ABOUT HERO */}
      <section className="about-hero">
        <div className="about-hero-content">
          <p className="about-label">GET TO KNOW US</p>

          <h1>
            More than groceries.
            <span> It's FreshCart.</span>
          </h1>

          <p>
            FreshCart brings your everyday shopping needs together
            in one convenient place. From fresh vegetables to
            quality non-veg products and delightful desserts,
            we make shopping simple.
          </p>

          <Link to="/veg" className="about-shop-btn">
            Explore Our Store →
          </Link>
        </div>

        <div className="about-hero-image">
          <img
            src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1000&q=85"
            alt="Fresh groceries at FreshCart"
          />
        </div>
      </section>

      {/* OUR STORY */}
      <section className="about-story">
        <div className="story-heading">
          <p className="about-label">OUR STORY</p>
          <h2>A simpler way to shop for everyday essentials.</h2>
        </div>

        <div className="story-description">
          <p>
            FreshCart was created with one simple idea:
            make everyday grocery shopping convenient and enjoyable.
          </p>

          <p>
            We bring different product categories under one roof,
            helping customers explore their favourite products
            without unnecessary complexity.
          </p>
        </div>
      </section>

      {/* MISSION AND VISION */}
      <section className="about-purpose">

        <div className="purpose-card mission-card">
          <span>01</span>
          <h2>Our Mission</h2>
          <p>
            To make everyday shopping simple, accessible and
            convenient by bringing essential products together
            in one place.
          </p>
        </div>

        <div className="purpose-card vision-card">
          <span>02</span>
          <h2>Our Vision</h2>
          <p>
            To create a user-friendly grocery shopping experience
            where customers can discover and choose products
            with confidence.
          </p>
        </div>

      </section>

      {/* WHAT WE OFFER */}
      <section className="about-offer">
        <div className="offer-heading">
          <p className="about-label">DISCOVER FRESHCART</p>
          <h2>Everything you need, in one place.</h2>
          <p>Explore our three main shopping categories.</p>
        </div>

        <div className="offer-grid">

          <div className="offer-card">
            <img
              src="https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=85"
              alt="Fresh vegetables"
            />
            <div>
              <h3>Fresh Vegetables</h3>
              <p>Everyday vegetables for your kitchen.</p>
            </div>
          </div>

          <div className="offer-card">
            <img
              src="https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?auto=format&fit=crop&w=600&q=85"
              alt="Non vegetarian products"
            />
            <div>
              <h3>Non-Veg</h3>
              <p>A selection of meat and seafood products.</p>
            </div>
          </div>

          <div className="offer-card">
            <img
              src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=85"
              alt="Desserts"
            />
            <div>
              <h3>Desserts</h3>
              <p>Sweet treats for special moments.</p>
            </div>
          </div>

        </div>
      </section>

      {/* CLOSING BANNER */}
      <section className="about-banner">
        <h2>Make your everyday shopping a little fresher.</h2>
        <p>Welcome to FreshCart. Fresh choices. Happy living.</p>
        <Link to="/home">Back to Home →</Link>
      </section>

      {/* FOOTER */}
      <footer className="about-footer">
        <h2>FreshCart<span>.</span></h2>
        <p>Fresh choices. Happy living.</p>
        <small>© 2026 FreshCart. All Rights Reserved.</small>
      </footer>

    </div>
  );
}

export default AboutUs;
