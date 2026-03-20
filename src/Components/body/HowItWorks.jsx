import React from "react";

const steps = [
  {
    icon: "add_circle",
    step: "01",
    title: "Create Orders",
    desc: "Manage and organize logistics orders from a centralized platform.",
  },
  {
    icon: "share",
    step: "02",
    title: "Coordinate Supply Chain",
    desc: "Connect logistics partners, carriers, and warehouses seamlessly.",
  },
  {
    icon: "location_searching",
    step: "03",
    title: "Track Operations",
    desc: "Gain real-time visibility into shipments and logistics workflows.",
  },
  {
    icon: "rocket_launch",
    step: "04",
    title: "Optimize Delivery",
    desc: "Improve delivery efficiency and streamline logistics processes.",
  },
];

const HowItWorks = () => (
  <div className="bg-[#004A69] text-white py-16 md:py-24">
    <div className="container mx-auto px-4">
      <div className="text-center mb-14">
        <p className="text-sm font-semibold uppercase tracking-widest text-[#0082b8] mb-2">
          Simple Process
        </p>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
          Manage Your Entire Logistics Journey
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {steps.map((s, i) => (
          <div key={i} className="relative text-center group">
            {/* Connector line */}
            {i < steps.length - 1 && (
              <div className="hidden lg:block absolute top-10 left-[60%] w-[80%] h-[2px] bg-white/20" />
            )}
            <div className="relative z-10">
              <div className="h-20 w-20 mx-auto bg-white/10 rounded-2xl flex items-center justify-center mb-5 group-hover:bg-white/20 transition-colors duration-300">
                <span
                  className="material-symbols-outlined text-white"
                  style={{ fontSize: "36px" }}
                >
                  {s.icon}
                </span>
              </div>
              <div className="text-4xl font-bold text-white/15 mb-2">
                {s.step}
              </div>
              <h3 className="text-xl font-semibold mb-3">{s.title}</h3>
              <p className="text-white/70 text-sm leading-relaxed max-w-xs mx-auto">
                {s.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default HowItWorks;