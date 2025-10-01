import { configureStore } from "@reduxjs/toolkit";
import customerReducer from "../Slice/customerReducer";


export const selectCustomers = (state) => state.customers;

export const store = configureStore({
  reducer: {
    customers: customerReducer,
  },
  devTools: true,
});
