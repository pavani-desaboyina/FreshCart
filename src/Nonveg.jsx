
import React from "react";
import "./Nonveg.css";

import { useDispatch } from "react-redux";
import { addToCart } from "./CartSlice";

import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function Nonveg() {

  const dispatch = useDispatch();

  const nonvegItems = [
    { id: 21, name: "Chicken", price: 220, quantity: "500 g", details: "Fresh quality chicken", image: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=500" },
    { id: 22, name: "Mutton", price: 750, quantity: "500 g", details: "Fresh and tender mutton", image: "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=500" },
    { id: 23, name: "Fish", price: 180, quantity: "500 g", details: "Fresh fish for everyday cooking", image: "https://images.unsplash.com/photo-1510130387422-82bed34b37e9?w=500" },
    { id: 24, name: "Prawns", price: 350, quantity: "500 g", details: "Fresh and delicious prawns", image: "https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=500" },
    { id: 25, name: "Crab", price: 400, quantity: "500 g", details: "Fresh quality crab", image: "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?w=500" },
    { id: 26, name: "Chicken Breast", price: 280, quantity: "500 g", details: "Boneless chicken breast", image: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=500" },
    { id: 27, name: "Chicken Wings", price: 240, quantity: "500 g", details: "Fresh chicken wings", image: "https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=500" },
    { id: 28, name: "Chicken Drumsticks", price: 260, quantity: "500 g", details: "Tender chicken drumsticks", image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=500" },
    { id: 29, name: "Eggs", price: 80, quantity: "6 pieces", details: "Farm fresh eggs", image: "https://images.unsplash.com/photo-1506976785307-8732e854ad03?w=500" },
    { id: 30, name: "Duck Meat", price: 450, quantity: "500 g", details: "Fresh duck meat", image: "https://images.unsplash.com/photo-1587593810167-a84920ea0781?w=500" },
    { id: 31, name: "Salmon Fish", price: 550, quantity: "500 g", details: "Premium salmon fish", image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=500" },
    { id: 32, name: "Rohu Fish", price: 200, quantity: "500 g", details: "Fresh Rohu fish", image: "https://images.unsplash.com/photo-1510130387422-82bed34b37e9?w=500" },
    { id: 33, name: "Tilapia Fish", price: 190, quantity: "500 g", details: "Fresh Tilapia fish", image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=500" },
    { id: 34, name: "Squid", price: 320, quantity: "500 g", details: "Fresh squid seafood", image: "https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=500" },
    { id: 35, name: "Lobster", price: 900, quantity: "500 g", details: "Premium fresh lobster", image: "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?w=500" },
    { id: 36, name: "Turkey Meat", price: 500, quantity: "500 g", details: "Quality turkey meat", image: "https://images.unsplash.com/photo-1574672280600-4accfa5b6f98?w=500" },
    { id: 37, name: "Chicken Liver", price: 150, quantity: "500 g", details: "Fresh chicken liver", image: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=500" },
    { id: 38, name: "Fish Fillet", price: 300, quantity: "500 g", details: "Fresh boneless fish fillet", image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=500" },
    { id: 39, name: "Quail", price: 350, quantity: "500 g", details: "Fresh quail meat", image: "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=500" },
    { id: 40, name: "Country Chicken", price: 350, quantity: "500 g", details: "Fresh country chicken", image: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=500" }
  ];

  function handleAddToCart(item) {
    dispatch(addToCart(item));
    toast.success(`${item.name} added to cart!`);
  }

  return (

    <div className="nonveg-container">

      <ToastContainer position="top-center" autoClose={2000} />

      <div className="nonveg-heading">
        <h1>Fresh Non-Veg Products</h1>
        <p>Quality meat and seafood for your everyday meals.</p>
      </div>

      <div className="nonveg-grid">

        {nonvegItems.map((item) => (

          <div className="nonveg-card" key={item.id}>

            <div className="nonveg-image">
              <img src={item.image} alt={item.name} />
              <span className="fresh-badge">Fresh</span>
            </div>

            <div className="nonveg-details">

              <h3>{item.name}</h3>

              <p>{item.details}</p>

              <span className="nonveg-quantity">
                {item.quantity}
              </span>

              <div className="nonveg-footer">

                <h3>₹{item.price}</h3>

                <button onClick={() => handleAddToCart(item)}>
                  Add to Cart
                </button>

              </div>

            </div>

          </div>

        ))}

      </div>

    </div>

  );
}

export default Nonveg;
