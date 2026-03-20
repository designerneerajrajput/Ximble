import React, { useState } from "react";
import { mainAppBaseUrl } from "../../Hooks/useHttp";
import AssessmentSection from "../AssessmentSection";

/* ───────────────────── DATA ───────────────────── */
const challenges = [
  { icon: "visibility_off", text: "Lack of real-time shipment visibility" },
  { icon: "schedule", text: "Delays in coordination between suppliers and carriers" },
  { icon: "payments", text: "High operational and shipping costs" },
  { icon: "inventory_2", text: "Inefficient inventory and planning" },
  { icon: "device_hub", text: "Multiple systems with no integration" },
];

const howXimbleSolves = [
  {
    icon: "local_shipping",
    title: "End-to-End Coordination",
    desc: "From pickup to final delivery, every step is managed seamlessly.",
  },
  {
    icon: "flight",
    title: "Multi-Modal Logistics",
    desc: "Across air, sea, and land — all from one platform.",
  },
  {
    icon: "location_on",
    title: "Real-Time Tracking",
    desc: "Live shipment tracking and performance monitoring.",
  },
  {
    icon: "group",
    title: "Vendor & Carrier Management",
    desc: "Centralized management of all logistics partners.",
  },
  {
    icon: "dashboard",
    title: "Centralized Dashboard",
    desc: "Complete visibility across your entire supply chain.",
  },
];

const capabilities = [
  {
    title: "Shipment Planning & Execution",
    icon: "route",
    items: [
      "Route optimization",
      "Carrier selection",
      "Cost-efficient shipping plans",
    ],
  },
  {
    title: "Multi-Modal Logistics Management",
    icon: "flight",
    items: ["Air freight", "Ocean freight", "Land transportation"],
  },
  {
    title: "Real-Time Visibility & Tracking",
    icon: "location_searching",
    items: [
      "Live shipment tracking",
      "Status updates across all touchpoints",
      "Proactive alerts for delays or disruptions",
    ],
  },
  {
    title: "Intelligent Decision Support",
    icon: "insights",
    items: [
      "Data-driven insights",
      "Predictive planning",
      "Performance optimization",
    ],
  },
  {
    title: "System Integration",
    icon: "settings_input_component",
    items: [
      "Integration with business systems",
      "Centralized data and reporting",
    ],
  },
];

const benefits = [
  {
    icon: "speed",
    title: "Faster Deliveries",
    desc: "Reduce delays with optimized routes and better coordination.",
  },
  {
    icon: "savings",
    title: "Lower Costs",
    desc: "Minimize inefficiencies and reduce unnecessary expenses.",
  },
  {
    icon: "visibility",
    title: "Complete Visibility",
    desc: "Track every shipment in real time from a single platform.",
  },
  {
    icon: "inventory",
    title: "Better Inventory Planning",
    desc: "Avoid stockouts and overstock situations.",
  },
  {
    icon: "tune",
    title: "Simplified Operations",
    desc: "Manage your entire supply chain with one partner.",
  },
];

const industriesSupported = [
  { icon: "shopping_cart", label: "E-commerce and D2C brands" },
  { icon: "factory", label: "Manufacturing companies" },
  { icon: "import_export", label: "Exporters and importers" },
  { icon: "store", label: "Retail and distribution businesses" },
];

const serviceFaqs = [
  {
    q: "What is the difference between 3PL and 4PL?",
    a: "3PL providers handle logistics execution such as transportation and warehousing. A 4PL provider like Ximble manages the entire supply chain, including strategy, coordination, and optimization.",
  },
  {
    q: "How does supply chain orchestration improve efficiency?",
    a: "It connects all supply chain processes into a unified system, improving coordination, reducing delays, and enabling faster decision-making.",
  },
  {
    q: "Is supply chain orchestration suitable for small businesses?",
    a: "Yes, it helps small businesses reduce complexity, optimize costs, and scale operations efficiently.",
  },
  {
    q: "How does Ximble support exports?",
    a: "Ximble simplifies exports by managing logistics, documentation, carrier coordination, and providing real-time tracking.",
  },
  {
    q: "Can I track my shipments in real time?",
    a: "Yes, you can monitor all shipments through a centralized dashboard with real-time updates.",
  },
];

const whyChooseItems = [
  "4PL expertise",
  "Technology-driven logistics solutions",
  "Global shipping network",
  "Startup-friendly approach",
  "End-to-end supply chain orchestration",
];

/* ───────────────────── COMPONENT ───────────────────── */
const SupplyChainOrchestration = () => {
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <>
      {/* ── Hero Section ── */}
      <div
        className="relative text-white pt-12 pb-28 sm:pt-20 sm:pb-36 md:pt-24 md:pb-40 lg:pt-32 lg:pb-48 px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center min-h-[60vh] sm:min-h-[70vh] md:min-h-[500px] lg:min-h-[600px] bg-no-repeat bg-cover bg-[center_100%] -mb-16 z-10"
        style={{ backgroundImage: "url('/images/teal_gradient_blur.png')" }}
      >
        <div
          className="absolute inset-0 bg-no-repeat bg-contain sm:bg-cover bg-center opacity-40"
          style={{ backgroundImage: "url('/images/world_map_dotted.png')" }}
        />
        <div className="relative z-10 container mx-auto text-center">
          <span className="inline-block bg-white/20 backdrop-blur-sm text-white text-xs font-semibold px-4 py-1.5 rounded-full mb-5 tracking-widest uppercase">
            Our Services
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 leading-tight">
            Supply Chain
            <br />
            Orchestration Services
          </h1>
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl mb-3 max-w-3xl mx-auto text-white/90">
            Simplify Your Logistics. Scale Your Business with Confidence.
          </p>
          <p className="text-sm sm:text-base md:text-lg mb-8 max-w-2xl mx-auto text-white/70">
            End-to-end Supply Chain Orchestration to help businesses streamline
            shipments across air, sea, and land through a single, tech-driven
            platform.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center sm:space-x-6">
            <a
              href={`${mainAppBaseUrl}/login`}
              className="w-full bg-white text-[#004A69] hover:bg-gray-100 sm:w-auto order-2 sm:order-1 font-semibold py-3 px-10 rounded-md transition duration-300 ease-in-out shadow-md hover:shadow-lg text-sm sm:text-base mt-4 sm:mt-0 cursor-pointer text-center"
            >
              Get Started
            </a>
            <button
              onClick={() => {
                const el = document.getElementById("assessment-section");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
              className="w-full border-2 border-white text-white hover:bg-white hover:text-[#004A69] sm:w-auto order-1 sm:order-2 font-semibold py-3 px-10 rounded-md transition duration-300 ease-in-out shadow-md hover:shadow-lg text-sm sm:text-base cursor-pointer"
            >
              Talk to us
            </button>
          </div>
        </div>
      </div>

      {/* ── What is Supply Chain Orchestration ── */}
      <div className="bg-white pt-28 pb-16 px-4">
        <div className="container mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
            <div className="lg:w-1/2">
              <p className="text-sm font-semibold uppercase tracking-widest text-[#0082b8] mb-2">
                What It Is
              </p>
              <h2 className="text-3xl md:text-4xl font-semibold text-[#004A69] mb-6 leading-tight">
                What is Supply Chain Orchestration?
              </h2>
              <p className="text-gray-600 text-base md:text-lg mb-6 leading-relaxed">
                Supply Chain Orchestration is the process of connecting,
                managing, and optimizing every step of your supply chain — from
                supplier to final delivery — using technology, data, and
                automation.
              </p>
              <p className="text-gray-600 text-base md:text-lg mb-6 leading-relaxed">
                Instead of managing logistics, vendors, and tracking separately,
                orchestration brings everything into one unified system.
              </p>
              <div className="bg-[#004A6908] border-l-4 border-[#0082b8] rounded-r-lg p-5">
                <p className="text-[#004A69] font-medium text-base md:text-lg italic">
                  You focus on growing your business while we handle the
                  complexity of your supply chain.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 mt-8">
                {["Air Freight", "Ocean Freight", "Land Transport", "Multi-Modal"].map(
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
            <div className="lg:w-1/2 w-full">
              <img
                src="/images/our-services-1.png"
                alt="Supply Chain Orchestration"
                className="w-full rounded-2xl shadow-xl object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      {/* ── Common Challenges ── */}
      <div className="bg-gray-50 py-16 md:py-24 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-14">
            <p className="text-sm font-semibold uppercase tracking-widest text-[#0082b8] mb-2">
              The Problem
            </p>
            <h2 className="text-3xl md:text-4xl font-semibold text-[#004A69] mb-4">
              Common Challenges Businesses Face
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto text-base leading-relaxed">
              These challenges can slow down growth and impact customer
              experience.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-4xl mx-auto">
            {challenges.map((c, i) => (
              <div
                key={i}
                className="flex items-center gap-4 bg-white rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                <div className="h-11 w-11 bg-red-50 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="material-symbols-outlined text-red-500">
                    {c.icon}
                  </span>
                </div>
                <p className="text-[#343434] text-sm font-medium">{c.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── How Ximble Solves This ── */}
      <div className="bg-[#004A69] text-white py-16 md:py-24 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-14">
            <p className="text-sm font-semibold uppercase tracking-widest text-[#0082b8] mb-2">
              The Solution
            </p>
            <h2 className="text-3xl md:text-4xl font-semibold mb-4">
              How Ximble Solves This
            </h2>
            <p className="text-white/75 max-w-3xl mx-auto text-base leading-relaxed">
              Ximble acts as your 4PL (Fourth-Party Logistics) partner,
              orchestrating your entire supply chain through a centralized,
              technology-enabled system.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {howXimbleSolves.map((item, i) => (
              <div
                key={i}
                className="bg-white/10 rounded-xl p-6 hover:bg-white/15 transition-colors duration-300"
              >
                <div className="h-12 w-12 bg-white/15 rounded-lg flex items-center justify-center mb-4">
                  <span className="material-symbols-outlined text-white">
                    {item.icon}
                  </span>
                </div>
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-white/70 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Capabilities ── */}
      <div className="bg-white py-16 md:py-24 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-14">
            <p className="text-sm font-semibold uppercase tracking-widest text-[#0082b8] mb-2">
              What We Offer
            </p>
            <h2 className="text-3xl md:text-4xl font-semibold text-[#004A69] mb-4">
              Our Supply Chain Orchestration Capabilities
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {capabilities.map((cap, i) => (
              <div
                key={i}
                className="bg-gray-50 rounded-xl p-6 hover:shadow-md transition-shadow duration-300 border border-gray-100"
              >
                <div className="h-12 w-12 bg-[#004A6914] rounded-lg flex items-center justify-center mb-4">
                  <span className="material-symbols-outlined text-[#004A69]">
                    {cap.icon}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-[#004A69] mb-4">
                  {cap.title}
                </h3>
                <ul className="space-y-2">
                  {cap.items.map((item, j) => (
                    <li key={j} className="flex items-start gap-2">
                      <span className="material-symbols-outlined text-[#0082b8] text-base mt-0.5">
                        check_circle
                      </span>
                      <span className="text-gray-600 text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Benefits ── */}
      <div className="bg-gray-50 py-16 md:py-24 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-14">
            <p className="text-sm font-semibold uppercase tracking-widest text-[#0082b8] mb-2">
              Key Benefits
            </p>
            <h2 className="text-3xl md:text-4xl font-semibold text-[#004A69] mb-4">
              Benefits of Supply Chain Orchestration
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {benefits.map((b, i) => (
              <div
                key={i}
                className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-300 text-center group"
              >
                <div className="h-14 w-14 mx-auto bg-[#004A6914] rounded-xl flex items-center justify-center mb-4 group-hover:bg-[#004A69] transition-colors duration-300">
                  <span className="material-symbols-outlined text-[#004A69] group-hover:text-white transition-colors duration-300 text-2xl">
                    {b.icon}
                  </span>
                </div>
                <h3 className="text-base font-semibold text-[#004A69] mb-2">
                  {b.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  {b.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Why It Matters for Startups & SMEs ── */}
      <div className="bg-white py-16 md:py-24 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="lg:w-1/2">
              <p className="text-sm font-semibold uppercase tracking-widest text-[#0082b8] mb-2">
                For Growing Businesses
              </p>
              <h2 className="text-3xl md:text-4xl font-semibold text-[#004A69] mb-6 leading-tight">
                Why It Matters for Startups and SMEs
              </h2>
              <p className="text-gray-600 text-base md:text-lg mb-4 leading-relaxed">
                As a growing business, managing logistics can take up valuable
                time and resources.
              </p>
              <p className="text-gray-600 text-base md:text-lg mb-6 leading-relaxed">
                Instead of dealing with multiple vendors, manual processes, and
                delays, supply chain orchestration allows you to streamline
                operations and focus on scaling your business.
              </p>
              <p className="text-[#004A69] font-medium text-base md:text-lg bg-[#004A6908] border-l-4 border-[#0082b8] rounded-r-lg p-4">
                Ximble helps you simplify logistics without the need to build
                large internal teams.
              </p>
            </div>
            <div className="lg:w-1/2 w-full">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {industriesSupported.map((ind, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-4 bg-gray-50 rounded-xl p-5 border border-gray-100"
                  >
                    <div className="h-10 w-10 bg-[#004A6914] rounded-lg flex items-center justify-center flex-shrink-0">
                      <span className="material-symbols-outlined text-[#004A69]">
                        {ind.icon}
                      </span>
                    </div>
                    <span className="text-[#343434] text-sm font-medium">
                      {ind.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Why Choose Ximble ── */}
      <div className="bg-[#004A69] text-white py-16 md:py-20 px-4">
        <div className="container mx-auto text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-[#0082b8] mb-2">
            Why Us
          </p>
          <h2 className="text-3xl md:text-4xl font-semibold mb-10">
            Why Choose Ximble?
          </h2>
          <div className="flex flex-wrap justify-center gap-4 max-w-3xl mx-auto">
            {whyChooseItems.map((item, i) => (
              <div
                key={i}
                className="flex items-center gap-3 bg-white/10 rounded-full px-6 py-3 hover:bg-white/20 transition-colors duration-300"
              >
                <span className="material-symbols-outlined text-[#0082b8] text-lg">
                  check_circle
                </span>
                <span className="text-sm font-medium">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── FAQ ── */}
      <div className="bg-white py-16 md:py-24 px-4">
        <div className="container mx-auto max-w-3xl">
          <div className="text-center mb-14">
            <p className="text-sm font-semibold uppercase tracking-widest text-[#0082b8] mb-2">
              Got Questions?
            </p>
            <h2 className="text-3xl md:text-4xl font-semibold text-[#004A69] mb-4">
              Frequently Asked Questions
            </h2>
          </div>
          <div className="space-y-3">
            {serviceFaqs.map((faq, i) => (
              <div
                key={i}
                className="border border-gray-200 rounded-xl overflow-hidden transition-all duration-300"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex justify-between items-center px-6 py-5 text-left hover:bg-gray-50 transition-colors duration-200 cursor-pointer"
                >
                  <span className="text-[#004A69] font-semibold pr-4">
                    {faq.q}
                  </span>
                  <span
                    className={`material-symbols-outlined text-[#0082b8] flex-shrink-0 transition-transform duration-300 ${
                      openFaq === i ? "rotate-180" : ""
                    }`}
                  >
                    expand_more
                  </span>
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    openFaq === i ? "max-h-60 pb-5" : "max-h-0"
                  }`}
                >
                  <p className="px-6 text-gray-600 text-sm leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── CTA ── */}
      <div className="bg-[#004A69] py-16 md:py-20 px-4">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Get Started
          </h2>
          <p className="text-white/80 max-w-2xl mx-auto mb-8 text-base md:text-lg leading-relaxed">
            Simplify your supply chain and scale your business with confidence.
            Contact our team today to learn how Ximble can support your logistics
            operations.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <button
              onClick={() => {
                const el = document.getElementById("assessment-section");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
              className="bg-white text-[#004A69] hover:bg-gray-100 font-semibold py-3 px-10 rounded-md transition duration-300 ease-in-out shadow-md hover:shadow-lg text-sm sm:text-base cursor-pointer"
            >
              Contact Our Team
            </button>
            <a
              href={`${mainAppBaseUrl}/login`}
              className="border-2 border-white text-white hover:bg-white hover:text-[#004A69] font-semibold py-3 px-10 rounded-md transition duration-300 ease-in-out shadow-md hover:shadow-lg text-sm sm:text-base cursor-pointer"
            >
              Start Shipping
            </a>
          </div>
        </div>
      </div>

      <AssessmentSection />
    </>
  );
};

export default SupplyChainOrchestration;