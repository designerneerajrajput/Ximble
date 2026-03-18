import React from "react";

const services = [
  {
    title: "Supply Chain Orchestration",
    description:
      "Seamlessly coordinating every link in your supply chain for maximum efficiency and agility. From sourcing raw materials to last-mile delivery, we bring end-to-end visibility and control to your operations.",
    details:
      "Our intelligent orchestration layer connects suppliers, manufacturers, and distributors in real time — reducing delays, minimizing costs, and enabling proactive decision-making at every stage of the supply chain.",
    image: "/images/our-services-1.png",
    link: "/services/supply-chain",
  },
  {
    title: "Aggregation Platform",
    description:
      "Bringing together data, systems, and services into one unified platform for smarter decision-making. Break down silos and gain a single source of truth across your entire business ecosystem.",
    details:
      "Our aggregation engine ingests, normalizes, and surfaces insights from hundreds of data sources — giving your teams the clarity they need to act fast, reduce risk, and drive growth.",
    image: "/images/our-services-2.png",
    link: "/services/aggregation",
  },
  {
    title: "Compliance Management",
    description:
      "Ensuring your operations align with all regulatory and industry standards, effortlessly. Stay audit-ready and reduce compliance risk with automated monitoring and reporting tools.",
    details:
      "From customs documentation to ESG reporting, our compliance suite handles evolving regulations across markets — so your team can focus on business, not paperwork. Real-time alerts keep you ahead of any regulatory changes.",
    image: "/images/our-services-3.png",
    link: "/services/compliance",
  },
  {
    title: "Trade Enablement",
    description:
      "Empowering seamless global trade through smart tools, insights, and infrastructure. Accelerate cross-border transactions and open new markets with confidence.",
    details:
      "We simplify the complexity of international trade — from tariff classification and duty optimization to trade finance and partner onboarding. Our platform turns global ambition into executable strategy.",
    image: "/images/our-services-4.png",
    link: "/services/trade",
  },
];

const ArrowIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="18"
    height="18"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
    className="ml-2 transition-transform duration-300 group-hover:translate-x-1"
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
  </svg>
);

const OurServices = () => {
  return (
    <section className="container mx-auto py-16 px-4">
      {/* Header */}
      <div className="text-center mb-14">
        <p className="text-sm font-semibold uppercase tracking-widest text-[#0082b8] mb-2">
          What We Offer
        </p>
        <h2 className="text-3xl md:text-4xl font-semibold text-[#004A69] mb-4">
          Our Services
        </h2>
        <p className="text-gray-500 max-w-2xl mx-auto text-base leading-relaxed">
          End-to-end solutions designed to simplify complexity, drive efficiency,
          and unlock growth — across every dimension of your supply chain and trade operations.
        </p>
      </div>

      {/* Service Cards */}
      <div className="grid grid-cols-1 gap-10">
        {services.map((service, index) => (
          <div
            key={index}
            className={`bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 flex flex-col ${
              index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
            } transition-shadow duration-300 hover:shadow-md`}
          >
            {/* Image */}
            <div className="relative w-full md:w-2/5 overflow-hidden">
              <img
                src={service.image}
                alt={service.title}
                className="w-full h-56 md:h-full object-cover transition-transform duration-500 hover:scale-105"
              />
              {/* Overlay number */}
              <div className="absolute top-4 left-4 bg-[#004A69] text-white text-xs font-bold w-8 h-8 rounded-full flex items-center justify-center shadow">
                {String(index + 1).padStart(2, "0")}
              </div>
            </div>

            {/* Content */}
            <div
              className={`p-8 md:p-10 flex flex-col justify-center md:w-3/5 ${
                index % 2 === 0 ? "md:pl-12" : "md:pr-12"
              }`}
            >
              {/* Tag */}
              <span className="inline-block text-xs font-semibold uppercase tracking-wider text-[#0082b8] bg-blue-50 px-3 py-1 rounded-full mb-4 self-start">
                Service {String(index + 1).padStart(2, "0")}
              </span>

              {/* Title */}
              <h3 className="text-2xl font-bold text-[#004A69] mb-3 leading-snug">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-gray-600 mb-3 leading-relaxed">
                {service.description}
              </p>

              {/* Extra detail text */}
              <p className="text-gray-500 text-sm leading-relaxed mb-6 border-l-4 border-[#0082b8] pl-4 bg-blue-50/40 py-2 pr-3 rounded-r-md">
                {service.details}
              </p>

              {/* Divider */}
              <div className="w-12 h-0.5 bg-[#0082b8] mb-6 rounded-full" />

              {/* Button */}
              <a
                href={service.link}
                className="group self-start inline-flex items-center bg-[#004A69] hover:bg-[#0082b8] text-white text-sm font-semibold px-6 py-3 rounded-lg transition-all duration-300 shadow-sm hover:shadow-md"
              >
                Discover More
                <ArrowIcon />
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default OurServices;