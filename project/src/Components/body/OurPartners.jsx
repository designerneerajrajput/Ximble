import React from "react";
import fedExLogo from "/images/fedEx.png";
import skyNetLogo from "/images/skyNet.png";
import dhlLogo from "/images/DHL.png";
import aramexLogo from "/images/aramex.png";
import upsLogo from "/images/ups.png";

const OurPartners = () => {
  const partners = [
    { name: "FedEx", logo: fedExLogo },
    { name: "SkyNet", logo: skyNetLogo },
    { name: "DHL", logo: dhlLogo },
    { name: "Aramex", logo: aramexLogo },
    { name: "UPS", logo: upsLogo },
  ];

  // Duplicate partners for seamless scrolling effect
  const duplicatedPartners = [...partners, ...partners, ...partners];

  return (
    <div className="py-12 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-4xl font-medium text-[#004A69] sm:text-4xl">
            Our Partners
          </h2>
          <p className="mt-4 text-base leading-6 text-[#484848]">
            Our partners help us deliver efficiency, innovation, and global
            reach.
          </p>
        </div>
        <div className="mt-10 overflow-hidden">
          {" "}
          <div className="flex flex-nowrap animate-scrollLogos  gap-x-10 md:gap-x-24 will-change-transform">
            {" "}
            {duplicatedPartners.map((partner, index) => (
              <div key={`${partner.name}-${index}`} className="flex-shrink-0">
                <img
                  className="h-8 sm:h-10 md:h-12 lg:h-12 object-contain"
                  src={partner.logo}
                  alt={partner.name}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default OurPartners;
