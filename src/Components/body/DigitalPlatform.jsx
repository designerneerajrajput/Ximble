import React from "react";

const platformFeatures = [
  { icon: "dashboard", label: "Centralized logistics dashboard" },
  { icon: "visibility", label: "Real-time shipment visibility" },
  { icon: "group_work", label: "Multi-partner supply chain coordination" },
  { icon: "insights", label: "Data-driven logistics insights" },
  { icon: "bolt", label: "Automated workflows" },
];

const DigitalPlatform = () => (
  <section className="w-full py-16 md:py-24 bg-white">
    <div className="container mx-auto px-4">
      <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
        {/* Left Content */}
        <div className="lg:w-1/2">
          <p className="text-sm font-semibold uppercase tracking-widest text-[#0082b8] mb-2">
            Our Platform
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-[#004A69] mb-6 leading-tight">
            Technology-Driven Supply Chain Management
          </h2>
          <p className="text-gray-600 text-base md:text-lg mb-8 leading-relaxed">
            Ximble leverages digital technology to provide businesses with
            greater visibility, control, and efficiency across their supply chain
            operations.
          </p>
          <div className="space-y-4">
            {platformFeatures.map((f, i) => (
              <div key={i} className="flex items-center gap-4">
                <div className="h-10 w-10 bg-[#004A6914] rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="material-symbols-outlined text-[#004A69]">
                    {f.icon}
                  </span>
                </div>
                <span className="text-[#343434] font-medium">{f.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Image */}
        <div className="lg:w-1/2 w-full">
          <img
            src="/images/desktop-1.jpg"
            alt="Ximble Platform"
            className="w-full rounded-2xl shadow-xl object-cover"
          />
        </div>
      </div>
    </div>
  </section>
);

export default DigitalPlatform;