
import React from "react";
import "./Desserts.css";

import { useDispatch } from "react-redux";
import { addToCart } from "./CartSlice";

import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function Desserts() {

  const dispatch = useDispatch();

  const desserts = [
    {
      id: 41,
      name: "Chocolate Cake",
      price: 350,
      quantity: "500 g",
      details: "Rich chocolate cake with creamy layers",
      image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500"
    },
    {
      id: 42,
      name: "Black Forest Cake",
      price: 400,
      quantity: "500 g",
      details: "Chocolate, cream and cherry layers",
      image: "https://images.unsplash.com/photo-1602351447937-745cb720612f?w=500"
    },
    {
      id: 43,
      name: "Strawberry Cheesecake",
      price: 280,
      quantity: "2 slices",
      details: "Creamy cheesecake with strawberry topping",
      image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=500"
    },
    {
      id: 44,
      name: "Chocolate Brownie",
      price: 120,
      quantity: "2 pieces",
      details: "Soft and fudgy chocolate brownies",
      image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500"
    },
    {
      id: 45,
      name: "Donuts",
      price: 100,
      quantity: "2 pieces",
      details: "Soft donuts with chocolate glaze",
      image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=500"
    },
    {
      id: 46,
      name: "Vanilla Ice Cream",
      price: 150,
      quantity: "500 ml",
      details: "Smooth and creamy vanilla flavour",
      image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=500"
    },
    {
      id: 47,
      name: "Gulab Jamun",
      price: 90,
      quantity: "6 pieces",
      details: "Soft milk dumplings in sugar syrup",
      image: "https://upload.wikimedia.org/wikipedia/commons/5/58/Two_Gulab_Jamun_in_a_plate_01.jpg"
    },
    {
      id: 48,
      name: "Cupcakes",
      price: 180,
      quantity: "4 pieces",
      details: "Soft cupcakes with creamy frosting",
      image: "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=500"
    }
  ];

  function handleAddToCart(item) {
    dispatch(addToCart(item));
    toast.success(`${item.name} added to cart!`);
  }

  return (
    <div className="desserts-container">

      <ToastContainer position="top-center" autoClose={2000} />

      <div className="desserts-heading">
        <h1>Delicious Desserts</h1>
        <p>Sweet treats and delightful flavours for every occasion.</p>
      </div>

      <div className="desserts-grid">

        {desserts.map((item) => (
          <div className="desserts-card" key={item.id}>

            <div className="desserts-image">
              <img src={item.image} alt={item.name} />
              <span className="dessert-badge">Delicious</span>
            </div>

            <div className="desserts-details">

              <h3>{item.name}</h3>

              <p>{item.details}</p>

              <span className="desserts-quantity">
                {item.quantity}
              </span>

              <div className="desserts-footer">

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

export default Desserts;
