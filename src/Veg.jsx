
import React from "react";
import "./Veg.css";

import { useDispatch } from "react-redux";
import { addToCart } from "./CartSlice";

import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function Veg() {

  const dispatch = useDispatch();


const vegetables = [
  { id: 1, name: "Tomato", price: 30, quantity: "500 g", details: "Rich in Lycopene", image: "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=500" },

  { id: 2, name: "Potato", price: 35, quantity: "1 kg", details: "A Good Source of Potassium", image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=500" },

  { id: 3, name: "Onion", price: 40, quantity: "1 kg", details: "Contains Natural Antioxidants", image: "https://images.unsplash.com/photo-1508747703725-719777637510?w=500" },

  { id: 4, name: "Carrot", price: 50, quantity: "500 g", details: "Rich in Beta-Carotene", image: "https://images.unsplash.com/photo-1445282768818-728615cc910a?w=500" },

  { id: 5, name: "Broccoli", price: 80, quantity: "500 g", details: "Rich in Vitamin C and K", image: "https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=500" },

  { id: 6, name: "Cabbage", price: 35, quantity: "1 piece", details: "Contains Vitamin K", image: "https://images.unsplash.com/photo-1594282486552-05b4d80fbb9f?w=500" },

  { id: 7, name: "Cauliflower", price: 45, quantity: "1 piece", details: "Rich in Vitamin C", image: "https://images.unsplash.com/photo-1568584711075-3d021a7c3ca3?w=500" },

  { id: 8, name: "Capsicum", price: 60, quantity: "500 g", details: "Rich in Vitamin C", image: "https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=500" },

  { id: 9, name: "Green Chilli", price: 20, quantity: "250 g", details: "Contains Capsaicin", image: "https://images.unsplash.com/photo-1588252303782-cb80119abd6d?w=500" },

  { id: 10, name: "Cucumber", price: 30, quantity: "500 g", details: "High Water Content", image: "https://images.unsplash.com/photo-1604977042946-1eecc30f269e?w=500" },

  { id: 11, name: "Brinjal", price: 40, quantity: "500 g", details: "Contains Anthocyanins", image: "https://2.wlimg.com/product_images/bc-full/2025/8/14740113/fresh-brinjal-1754569785-8254153.jpeg" },

  { id: 12, name: "Spinach", price: 25, quantity: "1 bunch", details: "Rich in Iron and Folate", image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=500" },

  { id: 13, name: "Beetroot", price: 35, quantity: "500 g", details: "Contains Natural Nitrates", image: "https://www.openbusiness.ru/upload/iblock/68c/j1nauc5nkrpbztyk3jls02tstgbce6q3/118.jpg" },

  { id: 14, name: "Radish", price: 30, quantity: "500 g", details: "Rich in Vitamin C", image: "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?auto=format&fit=crop&w=600&q=85" },

  { id: 15, name: "Ladies Finger", price: 45, quantity: "500 g", details: "Rich in Dietary Fibre", image: "https://images.unsplash.com/photo-1425543103986-22abb7d7e8d2?w=500" },

  { id: 16, name: "Pumpkin", price: 40, quantity: "1 kg", details: "Rich in Beta-Carotene", image: "https://images.unsplash.com/photo-1570586437263-ab629fccc818?w=500" },

  { id: 17, name: "Green Peas", price: 55, quantity: "500 g", details: "Plant-Based Protein Source", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Green_pea_pods.jpg" },

  { id: 18, name: "Garlic", price: 70, quantity: "250 g", details: "Contains Allicin Compounds", image: "https://images.unsplash.com/photo-1540148426945-6cf22a6b2383?w=500" },

  { id: 19, name: "Ginger", price: 40, quantity: "250 g", details: "Contains Gingerol", image: "https://commons.wikimedia.org/wiki/Special:FilePath/Fresh_ginger_rhizome_01.jpg" },

  { id: 20, name: "Sweet Corn", price: 50, quantity: "2 pieces", details: "Contains Dietary Fibre", image: "https://images.unsplash.com/photo-1551754655-cd27e38d2076?w=500" }
];


  function handleAddToCart(item) {
    dispatch(addToCart(item));
    toast.success(`${item.name} added to cart!`);
  }

  return (
    <div className="veg-container">

      <ToastContainer position="top-center" autoClose={2000} />

      <div className="veg-heading">
        <h1>Fresh Vegetables</h1>
        <p>Farm-fresh vegetables for healthy everyday cooking.</p>
      </div>

      <div className="veg-grid">

        {vegetables.map((item) => (
          <div className="veg-card" key={item.id}>

            <div className="veg-image">
              <img src={item.image} alt={item.name} />
              <span className="fresh-badge">Fresh</span>
            </div>

            <div className="veg-details">
              <h3>{item.name}</h3>
              <p>{item.details}</p>

              <span className="veg-quantity">
                {item.quantity}
              </span>

              <div className="veg-footer">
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

export default Veg;
