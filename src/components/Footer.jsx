import React from "react";
import { assets } from "../assets/assets";

const Footer = () => {
  return (
    <footer className="w-full bg-gray-200 pt-20 pb-12"> {/* Increased top padding */}
      {/* Inner content container for padding but full width bg */}
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3 lg:gap-x-20 max-w-screen-xl mx-auto">
          {/* Left: Logo and Info */}
          <div>
            <div className="w-36">
              <img src={assets.logo} alt="Logo" />
            </div>
            <p className="mt-4 text-gray-700">
  At <b>Forever</b>, we believe fashion should be timeless and effortless. 
  Our collections are designed to combine modern trends with classic 
  elegance, making it easy for you to express your personal style every day.
</p>

            <ul className="mt-8 flex gap-6">
              {/* Social icons */}
            </ul>
          </div>

          {/* Middle empty */}
          <div></div>

          {/* Right: Company and Legal */}
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-2 lg:gap-x-20">
            <div>
              <p className="font-medium text-gray-900">Company</p>
              <ul className="mt-6 space-y-4 text-sm">
                <li><a href="#" className="text-gray-700 hover:opacity-75">About</a></li>
                <li><a href="#" className="text-gray-700 hover:opacity-75">Meet the Team</a></li>
                <li><a href="#" className="text-gray-700 hover:opacity-75">Accounts Review</a></li>
              </ul>
            </div>
            <div>
              <p className="font-medium text-gray-900">Legal</p>
              <ul className="mt-6 space-y-4 text-sm">
                <li><a href="#" className="text-gray-700 hover:opacity-75">Accessibility</a></li>
                <li><a href="#" className="text-gray-700 hover:opacity-75">Returns Policy</a></li>
                <li><a href="#" className="text-gray-700 hover:opacity-75">Refund Policy</a></li>
                <li><a href="#" className="text-gray-700 hover:opacity-75">Hiring-3 Statistics</a></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom copyright */}
        <p className="text-xs text-gray-500 text-center mt-12">
          &copy; 2025. Forever. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;