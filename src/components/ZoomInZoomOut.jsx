import React from "react";
import buger from "../assets/buger.png";
import bu1 from "../assets/Group 116.png";
import bu2 from "../assets/Group 117.png";

function ZoomInZoomOut() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="group relative bg-white rounded-2xl shadow-lg p-6 w-80 transform transition-transform duration-500 hover:scale-105 hover:shadow-2xl hover:bg-red-500 duration-500">
        <h2 className="text-2xl font-bold mb-4 text-center text-gray-800 transition-colors duration-300 group-hover:text-white">
          TEXSAX BURGER
        </h2>

        {/* Burger image container */}
        <div className="relative mb-4">
          {/* Main burger image */}
          <img src={buger} alt="Card" className="rounded-xl w-full" />

          {/* Top-right decorative image (moves to top-right on hover) */}
          <img
            src={bu2}
            alt="decoration"
            className="absolute top-1/2 left-1/2 w-8 h-8 opacity-0 transform -translate-x-1/2 -translate-y-1/2 transition-all duration-500 group-hover:opacity-75 group-hover:translate-x-[65px] group-hover:-translate-y-[80px]"
          />

          {/* Bottom-left decorative image (moves to bottom-left on hover) */}
          <img
            src={bu2}
            alt="decoration"
            className="absolute top-1/2 left-1/2 w-8 h-8 opacity-0 transform -translate-x-1/2 -translate-y-1/2 transition-all duration-500 group-hover:opacity-75 group-hover:-translate-x-[100px] group-hover:translate-y-[40px] rotate-[260deg] "
          />
        </div>

        {/* Text area directly below image */}
        <div className="relative h-16 flex items-center justify-center">
          {/* Normal text */}
          <p className="absolute text-gray-600 text-sm text-center transition-opacity duration-300 group-hover:opacity-0">
            Juicy beef burger with fresh lettuce, cheese and special house sauce
          </p>

          {/* Hover text */}
          <div className="absolute opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex flex-col items-center justify-center text-center mr-9">
            <div className="inline-flex items-center justify-center">
              <img src={bu1} alt="decoration" className="w-8 h-8 ml-10 mb-6 filter brightness-0 invert " />
              <span className="text-white text-xl font-bold">Best<br />Burger</span>

              <img
                src={bu1}
                alt="decoration"
                className="w-8 h-8  rotate-[200deg] mt-8 filter brightness-0 invert"
              />
            </div>
          </div>
        </div>

        <button className="mt-4 ml-9 w-[200px] bg-amber-500 text-amber-100 py-2 rounded-xl shadow-md transition duration-300">
          Order Now
        </button>
      </div>
    </div>
  );
}

export default ZoomInZoomOut;
