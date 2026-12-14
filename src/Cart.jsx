
import React from "react";
import "./Cart.css";
import { useSelector, useDispatch } from "react-redux";
import { addToCart, decrementQuantity, removeFromCart } from "./CartSlice";
import { toast, ToastContainer } from "react-toastify";

function Cart() {

  let cartItems = useSelector((globalState) => globalState.cart);
  let dispatch = useDispatch();

  let totalAmount = cartItems.reduce(
    (total, item) => total + item.price * item.quantity, 0
  );

  return (

  

    <div className="cart-container">

      <h1>My Cart</h1>

      <ToastContainer position="top-right" autoClose={5000} />
      <p className="cart-subtitle">Your FreshCart Shopping Details</p>

      {cartItems.length === 0 ? (
        <h2 className="empty-cart">Your Cart is Empty!</h2>
      ) : (

        <div className="cart-products">

          {cartItems.map((item) => (

            <div className="cart-item" key={item.id}>

              <img src={item.image} alt={item.name} />

              <div className="cart-details">

                <h3>{item.name}</h3>

                <p>Price: ₹{item.price}</p>

                <p>Quantity: {item.quantity}</p>

                <h4>
                  Total Price: ₹{item.price * item.quantity}
                </h4>

               <button onClick={() => dispatch(addToCart(item))}>
  +
</button>

<button onClick={() => dispatch(decrementQuantity(item))}>
  -
</button>

               <button
  onClick={() => {
    dispatch(removeFromCart(item));
    toast.error(`Product ${item.name} removed from cart successfully!`);
  }}
>
  Remove
</button>
		)	

              </div>

            </div>

          ))}

          <div className="cart-total">
            <h2>Grand Total: ₹{totalAmount}</h2>
          </div>

        </div>

      )}

    </div>
  );
}

export default Cart;
