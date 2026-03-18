import React from "react";
import AssessmentSection from "../AssessmentSection";
import { mainAppBaseUrl } from "../../Hooks/useHttp";

const features = [
  {
    icon: "hub",
    title: "Multi-Carrier Aggregation",
    description:
      "Connect to 100+ shipping carriers, freight forwarders, and 3PLs through a single API. Compare rates and capacity in real time.",
  },
  {
    icon: "price_check",
    title: "Instant Rate Comparison",
    description:
      "Get live, bindable rates from multiple carriers side-by-side. Make smarter booking decisions based on cost, transit time, and reliability.",
  },
  {
    icon: "api",
    title: "Unified API Layer",
    description:
      "One integration connects you to the entire logistics ecosystem. Eliminate multiple point-to-point integrations and reduce technical debt.",
  },
  {
    icon: "dataset",
    title: "Data Normalization",
    description:
      "Automatically normalize data from disparate systems into a consistent format. Build on clean, reliable, actionable data.",
  },
  {
    icon: "analytics",
    title: "Advanced Analytics",
    description:
      "Aggregate data across all your logistics providers to surface trends, benchmark performance, and identify cost-saving opportunities.",
  },
  {
    icon: "sync",
    title: "Real-Time Sync",
    description:
      "Keep all systems in sync with bi-directional, real-time data flows across your ERP, WMS, TMS, and carrier portals.",
  },
];

const integrations = [
  { icon: "flight", label: "Air Carriers" },
  { icon: "directions_boat", label: "Ocean Lines" },
  { icon: "local_shipping", label: "Road Carriers" },
  { icon: "train", label: "Rail Networks" },
  { icon: "warehouse", label: "Warehousing" },
  { icon: "inventory_2", label: "WMS / ERP" },
  { icon: "account_balance", label: "Customs Portals" },
  { icon: "payments", label: "Finance Systems" },
];

const AggregationPlatform = () => {
  return (
    <>
      {/* Hero Section */}
      <div
        className="relative text-white pt-12 pb-28 sm:pt-20 sm:pb-36 md:pt-24 md:pb-40 lg:pt-32 lg:pb-48 px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center min-h-[60vh] sm:min-h-[70vh] md:min-h-[500px] lg:min-h-[600px] bg-no-repeat bg-cover bg-[center_100%] -mb-16 z-10"
        style={{ backgroundImage: "url('/images/teal_gradient_blur.png')" }}
      >
        <div
          className="absolute inset-0 bg-no-repeat bg-contain sm:bg-cover bg-center opacity-40"
          style={{ backgroundImage: "url('/images/world_map_dotted.png')" }}
        ></div>
        <div className="relative z-10 container mx-auto text-center">
          <span className="inline-block bg-white/20 backdrop-blur-sm text-white text-xs font-semibold px-4 py-1.5 rounded-full mb-5 tracking-widest uppercase">
            Our Services
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 leading-tight">
            Aggregation
            <br />
            Platform
          </h1>
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl mb-8 max-w-2xl mx-auto text-white/90">
            Bringing together data, systems, and services into one unified
            platform for smarter, faster logistics decisions.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center sm:space-x-6">
            <a
              href={`${mainAppBaseUrl}/login`}
              className="w-full bg-white text-teal-600 hover:bg-gray-100 sm:w-auto sm:text-blue-600 sm:hover:bg-gray-200 order-2 sm:order-1 font-semibold py-3 px-10 rounded-md transition duration-300 ease-in-out shadow-md hover:shadow-lg text-sm sm:text-base mt-4 sm:mt-0 cursor-pointer"
            >
              Get Started
            </a>
            <button
              onClick={() => {
                const assessmentSection =
                  document.getElementById("assessment-section");
                if (assessmentSection) {
                  assessmentSection.scrollIntoView({ behavior: "smooth" });
                }
              }}
              className="w-full border-2 border-white text-white hover:bg-white hover:text-blue-600 sm:w-auto order-1 sm:order-2 font-semibold py-3 px-10 rounded-md transition duration-300 ease-in-out shadow-md hover:shadow-lg text-sm sm:text-base cursor-pointer"
            >
              Talk to us
            </button>
          </div>
        </div>
      </div>

      {/* Overview Section */}
      <div className="bg-white pt-28 pb-16 px-4">
        <div className="container mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
            <div className="lg:w-1/2 w-full order-2 lg:order-1">
              <img
                src="/images/our-services-2.png"
                alt="Aggregation Platform"
                className="w-full rounded-2xl shadow-xl object-cover"
              />
            </div>
            <div className="lg:w-1/2 order-1 lg:order-2">
              <h2 className="text-3xl md:text-4xl font-semibold text-[#004A69] mb-6 leading-tight">
                One Platform.
                <br />
                Infinite Connections.
              </h2>
              <p className="text-gray-600 text-base md:text-lg mb-6 leading-relaxed">
                Managing multiple carriers, systems, and data sources is
                inefficient and error-prone. Our Aggregation Platform brings
                them all under one roof — normalizing data, unifying workflows,
                and delivering a single source of truth for your entire
                logistics operation.
              </p>
              <p className="text-gray-600 text-base md:text-lg leading-relaxed">
                Whether you're comparing rates across 50 carriers or
                consolidating shipment data from 10 different systems, our
                platform handles it seamlessly so you can focus on making
                smarter decisions.
              </p>
              <div className="flex flex-wrap gap-4 mt-8">
                {["100+ Carriers", "Single API", "Real-time Data", "Smart Analytics"].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="bg-[#004A6914] text-[#004A69] text-sm font-medium px-4 py-2 rounded-full"
                    >
                      {tag}
                    </span>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="bg-gray-50 py-16 px-4">
        <div className="container mx-auto">
          <h2 className="text-3xl md:text-4xl font-semibold text-center text-[#004A69] mb-4">
            Platform Capabilities
          </h2>
          <p className="text-gray-500 text-center max-w-2xl mx-auto mb-12 text-base md:text-lg">
            Powerful aggregation features designed to unify your logistics
            ecosystem and drive operational excellence.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                <div className="h-12 w-12 bg-[#004A6914] rounded-lg flex items-center justify-center mb-4">
                  <span className="material-symbols-outlined text-[#004A69]">
                    {feature.icon}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-[#343434] mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Integration Ecosystem */}
      <div className="bg-[#004A69] text-white py-16 px-4">
        <div className="container mx-auto">
          <h2 className="text-3xl md:text-4xl font-semibold text-center mb-4">
            What We Connect
          </h2>
          <p className="text-white/80 text-center max-w-xl mx-auto mb-12 text-base">
            Our platform aggregates data and services from across the entire
            logistics and trade ecosystem.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto">
            {integrations.map((item, index) => (
              <div
                key={index}
                className="bg-white/10 rounded-xl p-5 flex flex-col items-center text-center backdrop-blur-sm hover:bg-white/20 transition-colors duration-300"
              >
                <span className="material-symbols-outlined text-white mb-3" style={{ fontSize: "32px" }}>
                  {item.icon}
                </span>
                <span className="text-sm text-white/90 font-medium">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Stats Banner */}
      <div className="bg-white py-14 px-4 border-b border-gray-100">
        <div className="container mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: "100+", label: "Connected carriers" },
              { value: "1 API", label: "Single integration" },
              { value: "Real-time", label: "Live rate comparison" },
              { value: "50%", label: "Less operational overhead" },
            ].map((stat, i) => (
              <div key={i}>
                <div className="text-3xl md:text-4xl font-bold text-[#004A69] mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-500 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <AssessmentSection />
    </>
  );
};

export default AggregationPlatform;