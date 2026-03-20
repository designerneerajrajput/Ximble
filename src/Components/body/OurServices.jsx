import React from "react";
import { Link } from "react-router-dom";

const services = [
  {
    icon: "conversion_path",
    title: "Supply Chain Orchestration",
    description:
      "Seamlessly coordinating every link in your supply chain for maximum efficiency and agility.",
    image: "/images/our-services-1.png",
    link: "/supply-chain-orchestration",
  },
  {
    icon: "device_hub",
    title: "Aggregation Platform",
    description:
      "Bringing together data, systems, and services into one unified platform for smarter decision-making.",
    image: "/images/our-services-2.png",
    link: "/aggregation-platform",
  },
  {
    icon: "verified",
    title: "Compliance Management",
    description:
      "Ensuring your operations align with all regulatory and industry standards effortlessly.",
    image: "/images/our-services-3.png",
    link: "/compliance-management",
  },
  {
    icon: "public",
    title: "Trade Enablement",
    description:
      "Empowering seamless global trade through smart tools, insights, and infrastructure.",
    image: "/images/our-services-4.png",
    link: "/trade-enablement",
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
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M17 8l4 4m0 0l-4 4m4-4H3"
    />
  </svg>
);

const OurServices = () => (
  <section className="container mx-auto py-16 md:py-24 px-4">
    <div className="text-center mb-14">
      <p className="text-sm font-semibold uppercase tracking-widest text-[#0082b8] mb-2">
        What We Offer
      </p>
      <h2 className="text-3xl md:text-4xl font-semibold text-[#004A69] mb-4">
        Our Services
      </h2>
      <p className="text-gray-500 max-w-2xl mx-auto text-base leading-relaxed">
        End-to-end solutions designed to simplify complexity, drive efficiency,
        and unlock growth across your supply chain and trade operations.
      </p>
    </div>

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
            <span className="inline-block text-xs font-semibold uppercase tracking-wider text-[#0082b8] bg-blue-50 px-3 py-1 rounded-full mb-4 self-start">
              Service {String(index + 1).padStart(2, "0")}
            </span>

            <div className="flex items-center gap-3 mb-3">
              <div className="h-10 w-10 bg-[#004A6914] rounded-lg flex items-center justify-center">
                <span className="material-symbols-outlined text-[#004A69]">
                  {service.icon}
                </span>
              </div>
              <h3 className="text-2xl font-bold text-[#004A69] leading-snug">
                {service.title}
              </h3>
            </div>

            <p className="text-gray-600 mb-6 leading-relaxed">
              {service.description}
            </p>

            <div className="w-12 h-0.5 bg-[#0082b8] mb-6 rounded-full" />

            <Link
              to={service.link}
              className="group self-start inline-flex items-center bg-[#004A69] hover:bg-[#0082b8] text-white text-sm font-semibold px-6 py-3 rounded-lg transition-all duration-300 shadow-sm hover:shadow-md"
            >
              Learn More
              <ArrowIcon />
            </Link>
          </div>
        </div>
      ))}
    </div>
  </section>
);

export default OurServices;