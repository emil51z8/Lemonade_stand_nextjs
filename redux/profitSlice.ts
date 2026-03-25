import { createSlice } from "@reduxjs/toolkit";

interface ProfitState {
  profit: number;
}

const initialState: ProfitState = {
  profit: 0,
};

const profitSlice = createSlice({
  name: "profit",
  initialState,
  reducers: {
    sellLemonade: (state) => {
      state.profit += 5;
    },
    buyLemons: (state) => {
      state.profit -= 2;
    },
  },
});

export const { sellLemonade, buyLemons } = profitSlice.actions;
export default profitSlice.reducer;