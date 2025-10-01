import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { selectCustomers } from "../store/CustomerStore";
import { deleteCustomer } from "../Slice/CustomerActions";

function CustomerView() {
  const customers = useSelector(selectCustomers) || [];
  const dispatch = useDispatch();

  return (
    <div className="flex flex-col items-center mt-10">
      <h2 className="text-xl font-bold mb-4">Customer List</h2>
      {customers.length === 0 ? (
        <p className="text-gray-500">No customers added yet.</p>
      ) : (
        <ul className="list-disc space-y-2">
          {customers.map((customer) => (
            <li key={customer.id} className="flex items-center gap-3">
              <span>{customer.name}</span>
              <button
                onClick={() => dispatch(deleteCustomer(customer.id))}
                className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default CustomerView;
