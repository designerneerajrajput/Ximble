import React, { useState, useRef } from "react";

const cardData = [
  {
    id: 1,
    icon: "support_agent",
    title: "Customer Management",
    features: ["Onboarding", "Statutory Verification", "Master data setup"],
    summary:
      "Seamlessly onboard customers with statutory verification and master data setup for a streamlined experience.",
  },
  {
    id: 2,
    icon: "package_2",
    title: "Order Management",
    features: ["Order Life-cycle Management", "Data Enhancement"],
    summary:
      "Manage the complete order lifecycle with advanced data enhancement for accuracy and efficiency.",
  },
  {
    id: 3,
    icon: "local_shipping",
    title: "Transport Management",
    features: ["Booking Platform", "Contract & Allocation Management"],
    summary:
      "Optimize bookings and manage contracts and allocations for flexible, reliable transportation solutions.",
  },
  {
    id: 4,
    icon: "conversion_path",
    title: "Visibility/Track and Trace",
    features: ["Near Real Time visibility", "Milestone Management"],
    summary:
      "Gain near real-time shipment visibility and milestone tracking for proactive supply chain management.",
  },
  {
    id: 5,
    icon: "group",
    title: "Customer Service",
    features: ["Deviation Management", "Exception Management"],
    summary:
      "Resolve deviations and exceptions quickly to ensure high customer satisfaction and operational continuity.",
  },
  {
    id: 6,
    icon: "bar_chart",
    title: "Management Reporting",
    features: ["Performance dashboards", "Rating and SLA management"],
    summary:
      "	Access performance dashboards and manage ratings and SLAs for actionable business insights.",
  },
  {
    id: 7,
    icon: "account_balance",
    title: "Freight Bill Audit",
    features: ["AI invoice verification", "Trade Finance", "Budget Management"],
    summary:
      "Leverage AI-powered invoice verification, trade finance, and budget management for cost control and accuracy.",
  },
  {
    id: 8,
    icon: "article_person",
    title: "Compliance Management",
    features: ["FTA and Trade benefits", "Duty/Taxes calculation"],
    summary:
      "Maximize trade benefits and ensure accurate duty/tax calculations for global compliance.",
  },
  {
    id: 9,
    icon: "device_hub",
    title: "Multi Source Tech",
    features: ["Demurrage & Detention", "Sustainability", "Risk Management"],
    summary:
      "Monitor demurrage, detention, sustainability, and risk for resilient and responsible supply chain operations.",
  },
];

const CraftedForYou = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const touchStartXRef = useRef(null);
  const touchEndXRef = useRef(null);

  const minSwipeDistance = 50; // Minimum distance for a swipe to be registered

  const handleTouchStart = (e) => {
    touchEndXRef.current = null; // Reset touchEndX for new swipe
    touchStartXRef.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e) => {
    if (touchStartXRef.current === null) {
      return; // Ignore move if touch hasn't started
    }
    touchEndXRef.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (touchStartXRef.current === null || touchEndXRef.current === null) {
      // Reset if swipe was not valid or completed
      touchStartXRef.current = null;
      touchEndXRef.current = null;
      return;
    }

    const distance = touchStartXRef.current - touchEndXRef.current;

    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (isLeftSwipe) {
      setCurrentIndex((prevIndex) =>
        prevIndex === cardData.length - 1 ? 0 : prevIndex + 1
      );
    } else if (isRightSwipe) {
      setCurrentIndex((prevIndex) =>
        prevIndex === 0 ? cardData.length - 1 : prevIndex - 1
      );
    } else {
      console.log("Touch End: No significant swipe detected");
    }

    // Reset touch positions for the next swipe
    touchStartXRef.current = null;
    touchEndXRef.current = null;
  };

  const Card = ({ icon, title, features, summary, isActive }) => {
    const [isFlipped, setIsFlipped] = useState(false);

    // Function to toggle flip state, useful for mobile tap
    const handleFlip = () => {
      setIsFlipped(!isFlipped);
    };

    return (
      <div
        className={`flip-card-container h-full w-full flex-shrink-0 ${
          isActive ? "opacity-100" : "opacity-70"
        } transition-opacity duration-300`}
        onClick={handleFlip} // For mobile tap to flip
      >
        <div className={`flip-card ${isFlipped ? "flipped" : ""}`}>
          {/* Front of the card */}
          <div className="flip-card-front p-6 shadow-sm flex flex-col">
            <div className="text-[#004A69] mb-4 h-12 w-12 bg-[#004A690D] rounded-lg flex items-center justify-center flex-shrink-0">
              <span className="material-symbols-outlined">{icon}</span>
            </div>
            <h4 className="text-xl font-semibold mb-4 text-[#343434]">
              {title}
            </h4>
            <p className="text-xs font-normal text-gray-600">{summary}</p>
          </div>

          {/* Back of the card */}
          <div className="flip-card-back">
            {features.map((feature, index) => (
              <div key={index} className="flex items-center mb-5">
                <span
                  className="material-symbols-outlined mr-3"
                  style={{ fontSize: "18px" }}
                >
                  arrow_right
                </span>
                <span>{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  return (
    <section className="w-full py-12 md:py-20 bg-white">
      {" "}
      {/* Overall component background to white */}
      <div className="container mx-auto bg-gradient-to-b from-white to-gray-200 rounded-2xl p-6 sm:p-8 md:p-12">
        {" "}
        {/* Inner panel with vertical gradient */}
        <h2 className="text-3xl sm:text-4xl font-medium text-center mb-2 text-[#004A69]">
          What We
        </h2>
        <h3 className="text-3xl sm:text-4xl font-medium text-center mb-10 md:mb-16 text-[#004A69]">
          Crafted just for you
        </h3>
        {/* Desktop Grid View */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-[20px]">
          {cardData.map((card) => (
            <div key={card.id} className="h-[220px]">
              {" "}
              {/* Added fixed height for consistent card size */}
              <Card
                icon={card.icon}
                title={card.title}
                features={card.features}
                summary={card.summary}
                isActive={true} // All cards active in grid view
              />
            </div>
          ))}
        </div>
        {/* Mobile Slider View */}
        <div className="md:hidden">
          <div
            className="relative overflow-hidden"
            style={{ touchAction: "pan-y" }} // Re-adding touch-action for swipe
          >
            <div
              className="flex transition-transform duration-300 ease-in-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
              onTouchStart={(e) => handleTouchStart(e)}
              onTouchMove={(e) => handleTouchMove(e)}
              onTouchEnd={(e) => handleTouchEnd(e)}
            >
              {cardData.map((card, index) => (
                <div
                  key={card.id}
                  className="w-full flex-shrink-0 px-2 h-[280px]"
                >
                  {" "}
                  {/* Added fixed height */}
                  {/* Added padding for spacing between cards if needed */}
                  <Card
                    icon={card.icon}
                    title={card.title}
                    features={card.features}
                    summary={card.summary}
                    isActive={index === currentIndex}
                  />
                </div>
              ))}
            </div>
            {/* Dots Navigation */}
            <div className="flex justify-center space-x-2 mt-8">
              {" "}
              {/* Increased margin-top for dots */}
              {cardData.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2.5 h-2.5 rounded-full transition-colors duration-300 ${
                    currentIndex === index
                      ? "bg-blue-600"
                      : "bg-gray-300 hover:bg-gray-400"
                  }`}
                  aria-label={`Go to card ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CraftedForYou;
