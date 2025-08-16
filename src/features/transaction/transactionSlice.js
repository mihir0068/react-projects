import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = {
  items: JSON.parse(localStorage.getItem("transactions")) || [],
};

const transactionSlice = createSlice({
  name: "transactions",
  initialState,
  reducers: {
    addTransaction: {
      reducer(state, action) {
        state.items.push(action.payload);
        localStorage.setItem("transactions", JSON.stringify(state.items));
      },
      prepare(text, amount, type) {
        return {
          payload: {
            id: nanoid(),
            text,
            amount: parseFloat(amount),
            type,
            date: new Date().toLocaleDateString(),
          },
        };
      },
    },
    deleteTransaction(state, action) {
      state.items = state.items.filter((t) => t.id !== action.payload);
      localStorage.setItem("transactions", JSON.stringify(state.items));
    },
  },
});

export const { addTransaction, deleteTransaction } = transactionSlice.actions;
export default transactionSlice.reducer;
