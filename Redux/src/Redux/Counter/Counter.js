import { createSlice } from "@reduxjs/toolkit";

const CounterSlice = createSlice({
  name: "counter",
  initialState: {
    value: 10,
  },
  reducers: {
    increment: (state) => {
      state.value += 1;
    },
    decrement: (state) => {
      state.value -= 1;
    },
    PlusByAmount: (state) => {
        state.value += 5;
    },
    inputChange: (state,actions) => {
        state.value += actions.payload
    }
  },
});

export const { increment, decrement, PlusByAmount, inputChange } = CounterSlice.actions;
export default CounterSlice.reducer;