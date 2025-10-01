import { ADD_CUSTOMER, DELETE_CUSTOMER } from "./CustomerActions";

const initialState = [];   

export default function customerReducer(state = initialState, action) {
  switch (action.type) {
    case ADD_CUSTOMER:
      return [...state, action.payload];
    case DELETE_CUSTOMER:
      return state.filter((customer) => customer.id !== action.payload);
    default:
      return state;
  }
}
