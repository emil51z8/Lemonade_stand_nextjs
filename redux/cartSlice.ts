import { createSlice } from "@reduxjs/toolkit";

export type CartItem = {
  idDrink: string;
  strDrink: string;
  strDrinkThumb: string;
  quantity: number;
};

interface CartState {
    cart: CartItem[];
}


type LemonDrink = {
        idDrink: string;
        strDrink: string;
        strDrinkThumb: string;
    };

const STORAGE_KEY = "cart";

function loadCart() {
  if (typeof window === "undefined") {
    return [];
  }

  const cart = localStorage.getItem(STORAGE_KEY);
  return cart ? JSON.parse(cart) : [];
}

const initialState: CartState = {
    cart: loadCart(),
}

const cartSlice = createSlice({
    name: "cart",
    initialState,
    reducers: {
        addItem: (state,action) => {
            const existingItem = state.cart.find(
                (item:LemonDrink) => item.idDrink === action.payload.idDrink
            );

            if(existingItem) {
                existingItem.quantity += 1;
            } else {
                state.cart.push({ ...action.payload, quantity: 1})
            }
            localStorage.setItem(STORAGE_KEY, JSON.stringify(state.cart));
        },
        removeItem: (state, action) => {
      const existingItem = state.cart.find(
        (item:LemonDrink) => item.idDrink === action.payload
      );

      if (existingItem) {
        if (existingItem.quantity > 1) {
          existingItem.quantity -= 1;
        } else {
          // Fjern helt hvis quantity = 1
          state.cart = state.cart.filter(
            (item:LemonDrink) => item.idDrink !== action.payload
          );
        }
      }

      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.cart));
    },
    }
})


export const { addItem, removeItem } = cartSlice.actions;
export default cartSlice.reducer;