import React from "react";
import { assets } from "../assets/assets";
import { useNavigate } from "react-router-dom";

const Hero = () => {
  const navigate = useNavigate();

  return (
    <div
      className="w-screen h-screen relative bg-cover bg-center"
      style={{ backgroundImage: `url(${assets.hero_img})` }}
    >
      {/* Overlay for darkening background */}
      <div className="absolute inset-0 bg-black/30"></div>

      {/* Text overlay */}
      <div className="absolute inset-0 flex flex-col justify-center items-center sm:items-start text-center sm:text-left px-6 sm:px-12 z-10 text-white">
        <h1 className="prata-regular text-3xl sm:text-4xl lg:text-5xl leading-relaxed mb-4">
          Latest Arrivals
        </h1>

        {/* Shop Now button */}
        <button
          onClick={() => navigate("/collection")}
          className="bg-white text-black px-4 py-3 rounded-full"
        >
          SHOP NOW
        </button>
      </div>
    </div>
  );
};

export default Hero;