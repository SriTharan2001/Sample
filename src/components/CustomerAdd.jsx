import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addCustomer } from "../Slice/CustomerActions"; 

function CustomerAdd() {
  const [input, setInput] = useState("");
  const dispatch = useDispatch();

  function handleAdd() {
    if (input.trim()) {
      const newCustomer = { id: Date.now(), name: input };
      dispatch(addCustomer(newCustomer));
      setInput("");
    }
  }

  return (
    <div className="flex flex-col items-center">
      <div className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter Customer Name"
          className="border border-gray-400 p-2 rounded w-64 text-center"
        />
        <button
          className="bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-600 transition"
          onClick={handleAdd}
        >
          Add Customer
        </button>
      </div>
    </div>
  );
}

export default CustomerAdd;
