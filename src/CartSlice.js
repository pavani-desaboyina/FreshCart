
import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",

  initialState: [],

  reducers: {

    // Add product or increase its quantity
    addToCart: (state, action) => {

      const existingItem = state.find(
        (item) => item.id === action.payload.id
      );

      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.push({
          ...action.payload,
          quantity: 1
        });
      }
    },

    // Remove product completely
    removeFromCart: (state, action) => {

      const itemIndex = state.findIndex(
        (item) => item.id === action.payload.id
      );

      if (itemIndex !== -1) {
        state.splice(itemIndex, 1);
      }
    },

    // Decrease product quantity
    decrementQuantity: (state, action) => {

      const item = state.find(
        (product) => product.id === action.payload.id
      );

      if (item) {

        if (item.quantity > 1) {
          item.quantity -= 1;
        } else {
          const itemIndex = state.findIndex(
            (product) => product.id === action.payload.id
          );

          state.splice(itemIndex, 1);
        }
      }
    }

  }
});

export const {addToCart,removeFromCart, decrementQuantity} = cartSlice.actions;

export default cartSlice.reducer;
