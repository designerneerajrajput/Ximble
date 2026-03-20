import React from "react";
import AssessmentSection from "../AssessmentSection";
import { mainAppBaseUrl } from "../../Hooks/useHttp";

const features = [
  {
    icon: "route",
    title: "End-to-End Visibility",
    description:
      "Track every shipment in near real-time across air, sea, and land. Get complete transparency from origin to destination with proactive milestone alerts.",
  },
  {
    icon: "conversion_path",
    title: "Automated Workflows",
    description:
      "Eliminate manual handoffs with intelligent automation. Streamline booking, documentation, and exception handling for a frictionless supply chain.",
  },
  {
    icon: "local_shipping",
    title: "Multi-Modal Coordination",
    description:
      "Seamlessly manage ocean, air, and ground freight from a single platform. Optimize mode selection based on cost, time, and reliability.",
  },
  {
    icon: "bar_chart",
    title: "Performance Analytics",
    description:
      "Gain actionable insights with real-time dashboards and KPI tracking. Identify bottlenecks and continuously improve your supply chain performance.",
  },
  {
    icon: "account_tree",
    title: "Carrier & Partner Network",
    description:
      "Access a vast network of vetted carriers and logistics partners. Compare rates, reliability scores, and capacity in real time.",
  },
  {
    icon: "support_agent",
    title: "Exception Management",
    description:
      "Proactively detect and resolve disruptions before they escalate. Intelligent alerts keep your team focused on what matters most.",
  },
];

const howItWorks = [
  {
    step: "01",
    title: "Connect & Configure",
    description:
      "Integrate your existing ERP, WMS, and carrier systems through our unified API layer in days, not months.",
  },
  {
    step: "02",
    title: "Plan & Execute",
    description:
      "Create optimized shipment plans, book carriers, and generate all required documentation from one screen.",
  },
  {
    step: "03",
    title: "Track & Optimize",
    description:
      "Monitor every shipment in real time and use predictive analytics to continuously improve your operations.",
  },
];

const SupplyChainOrchestration = () => {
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
            Supply Chain
            <br />
            Orchestration
          </h1>
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl mb-8 max-w-2xl mx-auto text-white/90">
            Seamlessly coordinate every link in your supply chain for maximum
            efficiency, agility, and end-to-end visibility.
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
                Orchestrate Your Entire
                <br />
                Supply Chain, Effortlessly
              </h2>
              <p className="text-gray-600 text-base md:text-lg mb-6 leading-relaxed">
                Modern supply chains are complex, multi-tiered, and
                unpredictable. Our Supply Chain Orchestration platform gives you
                a single, intelligent control tower to plan, execute, and
                optimize every movement — from order creation to final delivery.
              </p>
              <p className="text-gray-600 text-base md:text-lg leading-relaxed">
                Whether you're managing domestic distribution or cross-border
                freight across multiple modes, we bring clarity, speed, and
                control to every link in your chain.
              </p>
              <div className="flex flex-wrap gap-4 mt-8">
                {["Air Freight", "Ocean Freight", "Road Logistics", "Multi-Modal"].map(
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

      {/* Features Grid */}
      <div className="bg-gray-50 py-16 px-4">
        <div className="container mx-auto">
          <h2 className="text-3xl md:text-4xl font-semibold text-center text-[#004A69] mb-4">
            Everything you need to orchestrate
          </h2>
          <p className="text-gray-500 text-center max-w-2xl mx-auto mb-12 text-base md:text-lg">
            A comprehensive suite of tools designed to give you complete control
            over your supply chain operations.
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

      {/* How It Works */}
      <div className="bg-[#004A69] text-white py-16 px-4">
        <div className="container mx-auto">
          <h2 className="text-3xl md:text-4xl font-semibold text-center mb-4">
            How It Works
          </h2>
          <p className="text-white/80 text-center max-w-xl mx-auto mb-12 text-base">
            Getting started is simple. We work alongside your team to deliver
            fast, seamless onboarding.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {howItWorks.map((step, index) => (
              <div key={index} className="relative">
                {index < howItWorks.length - 1 && (
                  <div className="hidden md:block absolute top-6 left-full w-full h-0.5 "></div>
                )}
                <div className="relative z-10">
                  <div className="text-5xl font-bold text-white/20 mb-3">
                    {step.step}
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                  <p className="text-white/75 text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>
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
              { value: "40%", label: "Reduction in logistics costs" },
              { value: "3x", label: "Faster shipment processing" },
              { value: "99%", label: "Shipment visibility coverage" },
              { value: "24/7", label: "Real-time monitoring" },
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

export default SupplyChainOrchestration;