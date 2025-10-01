import React from "react";
import sampleImage from "../assets/react.svg";

function BillTable() {
 const bills = [
  { item: "Pizza", amount: "$15.00", status: "Paid" },
  { item: "Burger", amount: "$10.00", status: "Pending" },
  { item: "Pasta", amount: "$12.00", status: "Paid" },
  { item: "Salad", amount: "$8.00", status: "Unpaid" },
  { item: "Sandwich", amount: "$6.50", status: "Paid" },
  { item: "Fries", amount: "$5.00", status: "Pending" },
  { item: "Taco", amount: "$7.00", status: "Paid" },
  { item: "Sushi", amount: "$20.00", status: "Unpaid" },
  { item: "Steak", amount: "$25.00", status: "Paid" },
  { item: "Noodles", amount: "$9.50", status: "Pending" },
  { item: "Dosa", amount: "$4.00", status: "Paid" },
  { item: "Idli", amount: "$3.00", status: "Paid" },
  { item: "Chicken Curry", amount: "$13.00", status: "Pending" },
  { item: "Mutton Biryani", amount: "$18.00", status: "Unpaid" },
  { item: "Paneer Tikka", amount: "$11.00", status: "Paid" },
];


  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="relative min-h-screen p-4">
      {/* Image and heading in same row */}
      <div className="flex items-center justify-center mb-8 space-x-4">
        <img
          src={sampleImage}
          alt="Bill Logo"
          className="h-10 w-auto print:h-6" // normal big, print small
        />
        <h1 className="text-4xl font-bold print:text-lg">Bill Table</h1>
      </div>

      <div className="overflow-x-auto mb-16">
        <table className="min-w-full divide-y divide-gray-200 text-base print:text-xs">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs print:text-[10px] font-medium text-gray-500 uppercase tracking-wider">
                Item
              </th>
              <th className="px-6 py-3 text-left text-xs print:text-[10px] font-medium text-gray-500 uppercase tracking-wider">
                Amount
              </th>
              <th className="px-6 py-3 text-left text-xs print:text-[10px] font-medium text-gray-500 uppercase tracking-wider">
                Status
              </th>
            </tr>
          </thead>

          <tbody className="bg-white divide-y divide-gray-200">
            {bills.map((bill, index) => (
              <tr key={index}>
                <td className="px-6 py-4 whitespace-nowrap text-sm print:text-[10px] print:px-2 print:py-1">
                  {bill.item}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm print:text-[10px] print:px-2 print:py-1">
                  {bill.amount}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm print:text-[10px] print:px-2 print:py-1">
                  {bill.status}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Bottom right print button, hidden when printing */}
      <div className="absolute right-4 print:hidden">
        <button
          onClick={handlePrint}
          className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Print
        </button>
      </div>
    </div>
  );
} 

export default BillTable;
