import React from "react";
import AssessmentSection from "../AssessmentSection";
import { mainAppBaseUrl } from "../../Hooks/useHttp";

const features = [
  {
    icon: "gavel",
    title: "Regulatory Compliance",
    description:
      "Stay ahead of ever-changing trade regulations across 180+ countries. Automated compliance checks flag issues before they cause costly delays.",
  },
  {
    icon: "receipt_long",
    title: "FTA & Trade Benefits",
    description:
      "Automatically identify and apply Free Trade Agreement benefits to minimize duty costs. Maximize your savings on every cross-border shipment.",
  },
  {
    icon: "calculate",
    title: "Duty & Tax Calculation",
    description:
      "Accurately compute duties, taxes, and tariffs for any trade lane in real time. Eliminate surprises and plan costs with precision.",
  },
  {
    icon: "description",
    title: "Document Management",
    description:
      "Generate, validate, and archive all trade documents — commercial invoices, packing lists, certificates of origin — in one secure repository.",
  },
  {
    icon: "policy",
    title: "Sanctions & Screening",
    description:
      "Screen parties, goods, and trade lanes against global sanctions lists and denied party databases automatically on every transaction.",
  },
  {
    icon: "notifications_active",
    title: "Compliance Alerts",
    description:
      "Receive instant alerts on regulatory changes, license expirations, and compliance risks. Never miss a critical update that affects your trade.",
  },
];

const complianceAreas = [
  {
    icon: "public",
    title: "Import & Export Controls",
    items: ["Dual-use goods classification", "Export license management", "Restricted party screening"],
  },
  {
    icon: "account_balance",
    title: "Customs & Duties",
    items: ["HS code classification", "Duty drawback claims", "Tariff rate optimization"],
  },
  {
    icon: "verified",
    title: "Trade Agreements",
    items: ["FTA eligibility checks", "Rules of origin management", "Preferential duty application"],
  },
];

const ComplianceManagement = () => {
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
            Compliance
            <br />
            Management
          </h1>
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl mb-8 max-w-2xl mx-auto text-white/90">
            Ensure your operations align with all regulatory and industry
            standards — automatically, accurately, and effortlessly.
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
                src="/images/our-services-3.png"
                alt="Compliance Management"
                className="w-full rounded-2xl shadow-xl object-cover"
              />
            </div>
            <div className="lg:w-1/2 order-1 lg:order-2">
              <h2 className="text-3xl md:text-4xl font-semibold text-[#004A69] mb-6 leading-tight">
                Trade with Confidence.
                <br />
                Comply Without Complexity.
              </h2>
              <p className="text-gray-600 text-base md:text-lg mb-6 leading-relaxed">
                Global trade compliance is increasingly complex — with
                constantly evolving regulations, sanctions lists, and
                multi-jurisdictional requirements. A single compliance failure
                can result in costly fines, shipment delays, and reputational
                damage.
              </p>
              <p className="text-gray-600 text-base md:text-lg leading-relaxed">
                Our Compliance Management solution automates every compliance
                check across your trade operations, giving you peace of mind and
                protecting your business at every step.
              </p>
              <div className="flex flex-wrap gap-4 mt-8">
                {["180+ Countries", "Auto Screening", "FTA Optimization", "Real-time Alerts"].map(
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
            Comprehensive Compliance Coverage
          </h2>
          <p className="text-gray-500 text-center max-w-2xl mx-auto mb-12 text-base md:text-lg">
            From import controls to FTA management — our platform handles the
            full spectrum of trade compliance requirements.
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

      {/* Compliance Areas */}
      <div className="bg-[#004A69] text-white py-16 px-4">
        <div className="container mx-auto">
          <h2 className="text-3xl md:text-4xl font-semibold text-center mb-4">
            Areas We Cover
          </h2>
          <p className="text-white/80 text-center max-w-xl mx-auto mb-12 text-base">
            Our platform provides end-to-end coverage across all critical
            compliance domains.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {complianceAreas.map((area, index) => (
              <div
                key={index}
                className="bg-white/10 rounded-2xl p-6 backdrop-blur-sm"
              >
                <div className="h-12 w-12 bg-white/20 rounded-lg flex items-center justify-center mb-4">
                  <span className="material-symbols-outlined text-white">
                    {area.icon}
                  </span>
                </div>
                <h3 className="text-lg font-semibold mb-4">{area.title}</h3>
                <ul className="space-y-3">
                  {area.items.map((item, i) => (
                    <li key={i} className="flex items-start text-sm text-white/80">
                      <span
                        className="material-symbols-outlined mr-2 text-white/60 flex-shrink-0"
                        style={{ fontSize: "16px" }}
                      >
                        check_circle
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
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
              { value: "180+", label: "Countries supported" },
              { value: "100%", label: "Automated screening" },
              { value: "Zero", label: "Compliance penalties" },
              { value: "2x", label: "Faster customs clearance" },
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

export default ComplianceManagement;