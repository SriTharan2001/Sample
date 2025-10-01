import React from "react";
import first from "../assets/imagezoomOunt1.jpg";
import second from "../assets/imageZoomout.jpg";
import third from "../assets/imagezoomoutland_install.png";
import { FaApple, FaGooglePlay } from "react-icons/fa";

function ImageZoomIn() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto p-6 justify-center items-center min-h-screen">
      {/* Left image with zoom on hover */}
      <div className="relative w-full h-[500px] rounded-lg shadow-lg overflow-hidden group">
        <img
          src={first}
          alt="Zoom"
          className="w-full h-full object-cover transform transition-transform duration-500 ease-in-out group-hover:scale-110"
        />
        <div className="absolute top-6 left-6 text-white max-w-xs">
          <h2 className="text-xl font-bold">TRY IT TODAY</h2>
          <p className="text-sm mt-2">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
          </p>
        </div>
      </div>

      {/* Right side with two zoomable sections */}
      <div className="flex flex-col gap-4">
        {/* First zoomable section */}
        <div className="relative h-[250px] rounded-lg shadow-lg overflow-hidden group">
          <img
            src={third}
            alt="Install App"
            className="w-full h-full object-cover transform transition-transform duration-500 ease-in-out group-hover:scale-110"
          />
          <div className="absolute inset-0 flex flex-col justify-center p-6 text-white bg-black/40">
            <h2 className="text-xl font-bold">INSTALL OUR APP</h2>
            <p className="text-sm mb-4">From App Store Or Google Play</p>
            <div className="flex gap-4">
              <button className="flex items-center gap-2 bg-black/70 px-4 py-2 rounded-lg hover:bg-black/90 transition">
                <FaApple className="text-2xl" />
                <span className="text-sm">App Store</span>
              </button>
              <button className="flex items-center gap-2 bg-black/70 px-4 py-2 rounded-lg hover:bg-black/90 transition">
                <FaGooglePlay className="text-2xl" />
                <span className="text-sm">Google Play</span>
              </button>
            </div>
          </div>
        </div>

        {/* Second zoomable section */}
        <div className="relative h-[250px] rounded-lg shadow-lg overflow-hidden group">
          <img
            src={second}
            alt="Crispy Bite"
            className="w-full h-full object-cover transform transition-transform duration-500 ease-in-out group-hover:scale-110"
          />
          <div className="absolute inset-0 flex flex-col justify-center p-6 text-white bg-gray-900/50">
            <h2 className="text-lg font-bold">CRISPY, EVERY BITE TASTE</h2>
            <p className="text-sm mt-2">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ImageZoomIn;
