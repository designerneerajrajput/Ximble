import React, { useState, useEffect } from "react";

const RealSolutions = () => {
  const stats = [
    { icon: "sentiment_very_satisfied", label: "Customer First Approach" },
    { icon: "finance_mode", label: "End to End Logistics Movement" },
    { icon: "handshake", label: "Multiple Shipping Solutions" },
    { icon: "diversity_3", label: "Experienced Team" },
  ];

  const getIconSize = () => {
    const width = window.innerWidth;
    if (width < 768) {
      // Small screens (e.g., mobile)
      return "60px";
    } else if (width < 1024) {
      // Medium screens (e.g., tablet)
      return "80px";
    } else {
      // Large screens (e.g., desktop)
      return "100px";
    }
  };

  const [iconSize, setIconSize] = useState(getIconSize());

  useEffect(() => {
    const handleResize = () => {
      setIconSize(getIconSize());
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Helper function to get specific border radius classes for cards
  const getCardBorderRadiusClass = (index) => {
    switch (index) {
      case 0:
        return "rounded-tl-3xl";
      case 1:
        return "rounded-tr-3xl";
      case 2:
        return "rounded-bl-3xl";
      case 3:
        return "rounded-br-3xl";
      default:
        return "";
    }
  };

  return (
    <div className="bg-[#004A69] text-white py-12 md:py-20">
      <div className="container mx-auto px-4 flex flex-col lg:flex-row items-start gap-12 lg:gap-20">
        {/* Left Section: Text Content */}
        <div className="lg:w-1/2 text-center lg:text-left">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-medium mb-6 leading-tight">
            Real solutions,
            <br />
            Rapid delivery.
          </h2>
          <p className="text-base sm:text-lg text-slate-300">
            Reliable logistics solutions tailored to your needs. With rapid
            delivery and seamless service, we help your business move faster and
            smarter.
          </p>
        </div>
        {/* Right Section: Stats Grid */}
        <div className="lg:w-1/2 w-full">
          <div className="grid grid-cols-2 gap-3">
            {stats.map((stat, index) => (
              <div
                key={index}
                className={`bg-[#2F83A67D] p-6 md:px-10 py-6 text-left shadow-lg flex flex-col justify-end h-36 md:h-50 ${getCardBorderRadiusClass(
                  index
                )}`}
              >
                {/* <p className="text-4xl sm:text-5xl lg:text-6xl font-bold">
                  {stat.value}
                </p> */}
                <span
                  className="material-symbols-outlined"
                  style={{ fontSize: iconSize }}
                >
                  {stat.icon}
                </span>
                <p className="text-xs sm:text-sm mt-3">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RealSolutions;
