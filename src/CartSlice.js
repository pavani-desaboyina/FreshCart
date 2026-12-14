import { createSlice } from "@reduxjs/toolkit";

let cartSlice = createSlice({
    name: "cart",
    initialState: [], 
    reducers: {
        addToCart: (state, action) => {
           let existingItem = state.find( item => item.name === action.payload.name)
            if(existingItem)
            {   existingItem.quantity += 1; 
            }
            else{
                let finalObject = {...action.payload,quantity:1};
                state.push(finalObject);
            }
        },
        removeFromCart: (state, action) => {
      let itemindex = state.findIndex(
        (item) => item.name === action.payload.name
      );
      if (itemindex != -1) {
        state.splice(itemindex, 1);
      }
    },
    decrementQuantity: (state, action) => {
  let item = state.find((product) => product.id === action.payload.id);

  if (item) {
    if (item.quantity > 1) {
      item.quantity -= 1;
    } else {
      state = state.filter((product) => product.id !== action.payload.id);
    }
  }

  return state;
},
    }
});

export const {addToCart,removeFromCart,decrementQuantity} = cartSlice.actions; 

//Export the slice then imported by store 
export default cartSlice.reducer