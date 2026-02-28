import React from "react";
import { assets } from "../assets/assets";
import Title from "./Title";

const OurPolicy = () => {
  return (
    <div className="py-20 text-center text-xs sm:text-sm md:text-base text-gray-700">
      {/* Heading */}
      <div className="text-center py-2 text-3xl">
        <Title text1="OUR" text2="POLICY" />
      </div>

      {/* Policy items */}
      <div className="flex flex-col sm:flex-row justify-around gap-8 sm:gap-2 mt-4">
        <div>
          <img src={assets.exchange_icon} className="w-12 m-auto mb-5" alt="" />
          <p className="font-semibold">Easy Exchange policy</p>
          <p className="text-gray-400">We offer hassle free exchange policy</p>
        </div>
        <div>
          <img src={assets.quality_icon} className="w-12 m-auto mb-5" alt="" />
          <p className="font-semibold">7 days return policy</p>
          <p className="text-gray-400">We provide 7 days free return policy</p>
        </div>
        <div>
          <img src={assets.support_img} className="w-12 m-auto mb-5" alt="" />
          <p className="font-semibold">Best Customer Support</p>
          <p className="text-gray-400">We provide 24/7 customer support</p>
        </div>
      </div>
    </div>
  );
};

export default OurPolicy;