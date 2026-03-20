import React from "react";

const whyChoose = [
  {
    icon: "hub",
    title: "Unified Logistics Platform",
    desc: "Manage supply chain operations through a single digital system.",
  },
  {
    icon: "monitoring",
    title: "Operational Visibility",
    desc: "Monitor shipments, supply chain movement, and logistics processes in real time.",
  },
  {
    icon: "public",
    title: "Simplified Global Trade",
    desc: "Reduce complexity across international logistics operations.",
  },
  {
    icon: "diversity_3",
    title: "Reliable Logistics Network",
    desc: "Coordinate with multiple logistics partners through one platform.",
  },
];

const WhyChooseSection = () => (
  <section className="py-16 md:py-24 bg-white">
    <div className="container mx-auto px-4">
      <div className="text-center mb-14">
        <p className="text-sm font-semibold uppercase tracking-widest text-[#0082b8] mb-2">
          Why Ximble
        </p>
        <h2 className="text-3xl md:text-4xl font-bold text-[#004A69] mb-4">
          Why Businesses Choose Ximble
        </h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        {whyChoose.map((item, i) => (
          <div
            key={i}
            className="flex items-start gap-5 p-6 rounded-xl bg-[#004A6908] hover:bg-[#004A6914] transition-colors duration-300"
          >
            <div className="h-12 w-12 bg-[#004A69] rounded-xl flex items-center justify-center flex-shrink-0">
              <span className="material-symbols-outlined text-white">
                {item.icon}
              </span>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-[#004A69] mb-1">
                {item.title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                {item.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default WhyChooseSection;