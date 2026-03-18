import React from "react";

const Policy = ({ backgroundImage, title, subtitle, contentSections }) => {
  return (
    <div className="text-gray-800">
      {/* Hero Section */}
      <div
        className="relative bg-cover bg-center py-24 md:py-32 lg:py-40"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h1 className="text-4xl sm:text-5xl md:text-5xl font-medium text-white mb-2">
            {title}
          </h1>
          <p className="text-base sm:text-lg md:text-base text-gray-200">
            {subtitle}
          </p>
        </div>
      </div>

      {/* Content Section */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 lg:py-20">
        {contentSections &&
          contentSections.map((section, index) => (
            <div key={index} className="mb-8 md:mb-12">
              {section.heading && (
                <h2 className="text-2xl sm:text-3xl font-semibold text-[#004A69] mb-4 md:mb-6">
                  {section.heading}
                </h2>
              )}
              {section.paragraphs &&
                section.paragraphs.map((paragraph, pIndex) => (
                  <p
                    key={pIndex}
                    className="text-base md:text-base leading-relaxed text-gray-700 mb-4"
                  >
                    {paragraph}
                  </p>
                ))}
            </div>
          ))}
      </div>
    </div>
  );
};

export default Policy;
