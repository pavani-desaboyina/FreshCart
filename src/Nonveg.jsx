
import React from "react";
import "./Nonveg.css";

import { useDispatch } from "react-redux";
import { addToCart } from "./CartSlice";

import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function NonVeg() {

  const dispatch = useDispatch();

 
const nonVegItems = [
  {
    id: "nonveg-1",
    name: "Fresh Chicken",
    price: 220,
    quantity: "1 kg",
    details: "A Rich Source of Protein",
    image: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=600"
  },
  {
    id: "nonveg-2",
    name: "Chicken Breast",
    price: 180,
    quantity: "500 g",
    details: "High in Lean Protein",
    image: "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=600"
  },
  {
    id: "nonveg-3",
    name: "Fresh Fish",
    price: 160,
    quantity: "500 g",
    details: "Contains Omega-3 Fatty Acids",
    image: "https://images.unsplash.com/photo-1510130387422-82bed34b37e9?w=600"
  },
  {
    id: "nonveg-4",
    name: "Fresh Prawns",
    price: 190,
    quantity: "250 g",
    details: "Rich in Protein and Selenium",
    image: "https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=600"
  },
  {
    id: "nonveg-5",
    name: "Fresh Mutton",
    price: 350,
    quantity: "500 g",
    details: "Contains Iron and Vitamin B12",
    image: "https://images.unsplash.com/photo-1602470520998-f4a52199a3d6?w=600"
  },
  {
    id: "nonveg-6",
    name: "Chicken Drumsticks",
    price: 200,
    quantity: "500 g",
    details: "A Good Source of Protein",
    image: "https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=600"
  }
];

  return (
    <div className="nonveg-container">

      <ToastContainer position="top-center" autoClose={2000} />

      <div className="nonveg-heading">
        <h1>Fresh Non-Veg</h1>
        <p>Quality chicken, fish and meat for your everyday meals.</p>
      </div>

      <div className="nonveg-grid">

        {nonVegItems.map((item) => (
          <div className="nonveg-card" key={item.id}>

            <div className="nonveg-image">
              <img src={item.image} alt={item.name} />
              <span className="quality-badge">Quality</span>
            </div>

            <div className="nonveg-details">

              <h3>{item.name}</h3>

              <p>{item.details}</p>

              <span className="nonveg-quantity">
                {item.quantity}
              </span>

              <div className="nonveg-footer">

                <h3>₹{item.price}</h3>

               <button> onClick={() => {
                dispatch(addToCart(item));
                }}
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

export default NonVeg;
