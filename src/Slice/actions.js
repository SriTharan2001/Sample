export const increment = () => ({ type: 'INCREMENT' });
export const decrement = () => ({ type: 'DECREMENT' });
export const deleteCustomer = (index) => ({ type: 'DELETE_CUSTOMER', payload: index });
