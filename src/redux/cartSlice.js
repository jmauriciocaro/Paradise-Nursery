// src/redux/cartSlice.js
import { createSlice } from '@reduxjs/toolkit';

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    items: {}, // { [productId]: { ...product, quantity } }
    totalQuantity: 0,
  },
  reducers: {
    addToCart(state, action) {
      const product = action.payload;
      if (state.items[product.id]) {
        state.items[product.id].quantity += 1;
      } else {
        state.items[product.id] = { ...product, quantity: 1 };
      }
      state.totalQuantity += 1;
    },
    incrementQuantity(state, action) {
      const id = action.payload;
      if (state.items[id]) {
        state.items[id].quantity += 1;
        state.totalQuantity += 1;
      }
    },
    decrementQuantity(state, action) {
      const id = action.payload;
      if (state.items[id] && state.items[id].quantity > 1) {
        state.items[id].quantity -= 1;
        state.totalQuantity -= 1;
      } else if (state.items[id]) {
        state.totalQuantity -= 1;
        delete state.items[id];
      }
    },
    removeFromCart(state, action) {
      const id = action.payload;
      if (state.items[id]) {
        state.totalQuantity -= state.items[id].quantity;
        delete state.items[id];
      }
    },
    clearCart(state) {
      state.items = {};
      state.totalQuantity = 0;
    },
  }
});

export const { addToCart, incrementQuantity, decrementQuantity, removeFromCart, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
