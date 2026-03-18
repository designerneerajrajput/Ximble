import React from "react";
import AssessmentSection from "../AssessmentSection";
import { mainAppBaseUrl } from "../../Hooks/useHttp";

const features = [
  {
    icon: "language",
    title: "Cross-Border Trade",
    description:
      "Simplify international trade with automated customs documentation, duty calculations, and clearance workflows across 180+ countries.",
  },
  {
    icon: "description",
    title: "Trade Documentation",
    description:
      "Generate accurate, compliant trade documents — bills of lading, certificates of origin, commercial invoices — instantly and error-free.",
  },
  {
    icon: "account_balance_wallet",
    title: "Trade Finance",
    description:
      "Access working capital solutions including invoice financing, letters of credit, and supply chain finance to keep your cash flow healthy.",
  },
  {
    icon: "currency_exchange",
    title: "Multi-Currency Support",
    description:
      "Transact confidently in 50+ currencies with real-time exchange rates, hedging recommendations, and automated FX settlement.",
  },
  {
    icon: "handshake",
    title: "Buyer & Seller Connect",
    description:
      "Discover verified trade partners, manage contracts, and coordinate transactions through a secure, trusted marketplace.",
  },
  {
    icon: "insights",
    title: "Trade Intelligence",
    description:
      "Leverage market data, trade flow analytics, and demand forecasting to identify new markets and optimize your global trade strategy.",
  },
];

const tradeSteps = [
  {
    step: "01",
    icon: "handshake",
    title: "Agreement & Setup",
    description:
      "Define trade terms, configure trade lanes, and set up your preferred carriers and financial instruments.",
  },
  {
    step: "02",
    icon: "description",
    title: "Documentation & Compliance",
    description:
      "Auto-generate all required trade documents and run compliance checks before goods are shipped.",
  },
  {
    step: "03",
    icon: "local_shipping",
    title: "Shipment & Tracking",
    description:
      "Book shipments, manage logistics, and track every consignment from pickup to proof of delivery.",
  },
  {
    step: "04",
    icon: "payments",
    title: "Settlement & Finance",
    description:
      "Automate invoice matching, payments, and reconciliation — reducing DSO and improving cash flow.",
  },
];

const TradeEnablement = () => {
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
            Trade
            <br />
            Enablement
          </h1>
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl mb-8 max-w-2xl mx-auto text-white/90">
            Empowering seamless global trade through smart tools, deep insights,
            and world-class infrastructure.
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
            <div className="lg:w-1/2">
              <h2 className="text-3xl md:text-4xl font-semibold text-[#004A69] mb-6 leading-tight">
                Unlock Your Global
                <br />
                Trade Potential
              </h2>
              <p className="text-gray-600 text-base md:text-lg mb-6 leading-relaxed">
                International trade is full of opportunity — but also
                complexity. Navigating customs, documentation, finance, and
                compliance across borders requires expertise, time, and the
                right technology.
              </p>
              <p className="text-gray-600 text-base md:text-lg leading-relaxed">
                Our Trade Enablement platform consolidates everything you need
                to trade globally into one powerful, intuitive experience.
                Reduce friction, reduce costs, and expand your reach with
                confidence.
              </p>
              <div className="flex flex-wrap gap-4 mt-8">
                {["Global Reach", "Trade Finance", "50+ Currencies", "Smart Docs"].map(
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
                src="/images/our-services-4.png"
                alt="Trade Enablement"
                className="w-full rounded-2xl shadow-xl object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Trade Journey Steps */}
      <div className="bg-gray-50 py-16 px-4">
        <div className="container mx-auto">
          <h2 className="text-3xl md:text-4xl font-semibold text-center text-[#004A69] mb-4">
            The Complete Trade Journey
          </h2>
          <p className="text-gray-500 text-center max-w-2xl mx-auto mb-12 text-base md:text-lg">
            From agreement to settlement — manage your entire trade lifecycle on
            one platform.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {tradeSteps.map((step, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-6 shadow-sm relative overflow-hidden"
              >
                <div className="text-6xl font-bold text-[#004A6910] absolute top-4 right-4">
                  {step.step}
                </div>
                <div className="h-12 w-12 bg-[#004A6914] rounded-lg flex items-center justify-center mb-4 relative z-10">
                  <span className="material-symbols-outlined text-[#004A69]">
                    {step.icon}
                  </span>
                </div>
                <h3 className="text-base font-semibold text-[#343434] mb-2 relative z-10">
                  {step.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed relative z-10">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="bg-white py-16 px-4">
        <div className="container mx-auto">
          <h2 className="text-3xl md:text-4xl font-semibold text-center text-[#004A69] mb-4">
            Built for Global Traders
          </h2>
          <p className="text-gray-500 text-center max-w-2xl mx-auto mb-12 text-base md:text-lg">
            Every feature designed to help you trade faster, smarter, and more
            profitably.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-xl p-6 hover:shadow-md transition-shadow duration-300"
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

      {/* Stats Banner */}
      <div className="bg-[#004A69] text-white py-14 px-4">
        <div className="container mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: "180+", label: "Countries & territories" },
              { value: "50+", label: "Currencies supported" },
              { value: "30%", label: "Reduction in trade costs" },
              { value: "5x", label: "Faster documentation" },
            ].map((stat, i) => (
              <div key={i}>
                <div className="text-3xl md:text-4xl font-bold text-white mb-2">
                  {stat.value}
                </div>
                <div className="text-white/70 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <AssessmentSection />
    </>
  );
};

export default TradeEnablement;