import React from "react";
import buger from "../assets/buger.png";
import { Heart, ShoppingCart, Star } from "lucide-react";

function HoverDropDown() {
  return (
    <div className="w-screen h-screen flex items-center justify-center bg-gray-100">
      <div className="flex flex-col items-center">
        {/* ==== Card Main ==== */}
        <div className="relative w-[300px] h-[350px] shadow-lg p-4 flex flex-col items-center justify-center overflow-hidden cursor-pointer rounded-xl group">
          {/* Overlay for top-to-bottom effect */}
          <span className="absolute inset-0 bg-gradient-to-b from-yellow-500 to-yellow-600 translate-y-[-100%] group-hover:translate-y-0 transition-transform duration-500 ease-out"></span>

          {/* Top-left small card with heart */}
          <div className="absolute top-3 left-3 bg-red-100 p-2 rounded-xl shadow-md cursor-pointer z-10">
            <Heart className="text-red-500 w-5 h-5" />
          </div>

          {/* Image */}
          <img
            src={buger}
            alt="Burger"
            className="w-full h-48 object-cover rounded-xl z-10"     
          />

          {/* Add to cart button */}
          <button className="relative bg-amber-400 mt-4 flex items-center gap-2 text-white px-4 py-2 rounded-xl shadow-md z-10 overflow-hidden group">
            {/* Background gradient for hover */}
            <span className="absolute inset-0 bg-gradient-to-r from-red-500 to-red-600 translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-500 ease-out rounded-xl"></span>

            {/* Button content stays above */}
            <span className="relative flex items-center gap-2">
              <ShoppingCart className="w-4 h-4" />
              ADD TO CART
            </span>
          </button>
        </div>

        {/* ==== Card Details (Below the Card) ==== */}
        <div className="mt-4 text-center">
          {/* Discount badge */}
          <div className="bg-green-100 text-green-600 px-3 py-1 rounded-full text-sm font-semibold">
            20% OFF 1,000,000
          </div>

          {/* Title */}
          <h2 className="mt-2 text-lg font-bold text-gray-800">Best Burger</h2>

         
          {/* Rating */}
          <div className="flex mt-2 justify-center gap-2">
            {[...Array(5)].map((_, i) => (
              <div
                key={i}
                className="p-1 rounded-full transition-all duration-300 hover:ring-2 hover:ring-yellow-500 hover:ring-offset-2 cursor-pointer"
              >
                <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
 
export default HoverDropDown;
