import React from "react";

const trustBenefits = [
  {
    icon: "visibility",
    title: "Real-time Supply Chain Visibility",
    desc: "Monitor every movement across your logistics operations in real time.",
  },
  {
    icon: "hub",
    title: "Centralized Logistics Management",
    desc: "Manage all logistics activities from one unified dashboard.",
  },
  {
    icon: "handshake",
    title: "Seamless Partner Coordination",
    desc: "Connect and coordinate effortlessly with carriers, vendors, and warehouses.",
  },
  {
    icon: "speed",
    title: "Improved Operational Efficiency",
    desc: "Streamline processes to reduce delays and cut operational costs.",
  },
];

const TrustedPlatform = () => (
  <section className="relative py-16 md:py-24 border border-white rounded-3xl mx-4 bg-[#004A6914]">
    <div
      className="absolute inset-0 bg-[#004A6914] opacity-40 border border-white rounded-3xl"
      style={{
        backgroundImage: "url('/images/vector-bg.png')",
        backgroundSize: "30%",
        backgroundPosition: "right center",
        backgroundRepeat: "no-repeat",
      }}
    />
    <div className="container mx-auto px-4 relative z-10">
      <div className="text-center mb-12">
        <p className="text-sm font-semibold uppercase tracking-widest text-[#0082b8] mb-2">
          Trusted by Businesses
        </p>
        <h2 className="text-3xl md:text-4xl font-bold text-[#004A69] mb-4">
          Simplifying Global Trade Operations
        </h2>
        <p className="text-gray-600 max-w-3xl mx-auto text-base md:text-lg leading-relaxed">
          Managing international logistics can involve multiple systems, vendors,
          and manual coordination. Ximble centralizes supply chain operations so
          businesses can manage logistics more efficiently and gain full
          visibility into their operations.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {trustBenefits.map((item, i) => (
          <div
            key={i}
            className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-300 text-center group"
          >
            <div className="h-14 w-14 mx-auto bg-[#004A6914] rounded-xl flex items-center justify-center mb-4 group-hover:bg-[#004A69] transition-colors duration-300">
              <span className="material-symbols-outlined text-[#004A69] group-hover:text-white transition-colors duration-300 text-2xl">
                {item.icon}
              </span>
            </div>
            <h3 className="text-base font-semibold text-[#004A69] mb-2">
              {item.title}
            </h3>
            <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>

      {/* Dashboard Images */}
      <div className="relative mt-14 flex justify-center items-center">
        <img
          src="/images/desktop-3.jpg"
          alt="Dashboard view 3"
          className="absolute w-full max-w-3xl transform translate-x-24 md:translate-x-40 lg:translate-x-90 shadow-xl rounded-lg hidden md:block scale-50"
        />
        <img
          src="/images/desktop-1.jpg"
          alt="Dashboard view 1"
          className="relative w-full max-w-3xl shadow-xl rounded-2xl z-10 scale-80"
        />
        <img
          src="/images/desktop-2.jpg"
          alt="Dashboard view 2"
          className="absolute w-full max-w-3xl transform -translate-x-24 md:-translate-x-40 lg:-translate-x-90 shadow-xl rounded-lg hidden md:block scale-50"
        />
      </div>
    </div>
  </section>
);

export default TrustedPlatform;