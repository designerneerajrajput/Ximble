import React from "react";
import RateCalcComponent from "./RateCalcComponent";

const RateCalculator = ({ backgroundImage, title, subtitle }) => {
  return (
    <div className="text-gray-800">
      {/* Hero Section */}
      <div
        className="relative bg-cover bg-center py-12 sm:py-16 md:py-24"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-medium text-white mb-2">
            {title}
          </h1>
          <p className="text-base sm:text-lg md:text-base text-gray-200">
            {subtitle}
          </p>
        </div>
      </div>

      {/* Content Section */}
      <div>
        <RateCalcComponent />
      </div>
    </div>
  );
};

export default RateCalculator;
