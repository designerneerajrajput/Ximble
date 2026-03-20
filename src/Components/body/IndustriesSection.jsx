import React from "react";

const industries = [
  {
    icon: "shopping_cart",
    title: "E-commerce & Retail",
    desc: "Streamline fulfillment and global shipping operations.",
  },
  {
    icon: "factory",
    title: "Manufacturing",
    desc: "Optimize supply chain movement from production to delivery.",
  },
  {
    icon: "import_export",
    title: "Exporters & Importers",
    desc: "Simplify international trade logistics.",
  },
  {
    icon: "trending_up",
    title: "Growing Businesses",
    desc: "Scale logistics operations with digital infrastructure.",
  },
];

const IndustriesSection = () => (
  <section className="bg-gray-50 py-16 md:py-24">
    <div className="container mx-auto px-4">
      <div className="text-center mb-14">
        <p className="text-sm font-semibold uppercase tracking-widest text-[#0082b8] mb-2">
          Who We Help
        </p>
        <h2 className="text-3xl md:text-4xl font-bold text-[#004A69] mb-4">
          Supporting Diverse Industries
        </h2>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {industries.map((ind, i) => (
          <div
            key={i}
            className="bg-white rounded-xl p-8 shadow-sm hover:shadow-lg transition-all duration-300 text-center group border border-gray-100 hover:border-[#0082b8]/30"
          >
            <div className="h-16 w-16 mx-auto bg-[#004A6914] rounded-2xl flex items-center justify-center mb-5 group-hover:bg-[#004A69] transition-colors duration-300">
              <span
                className="material-symbols-outlined text-[#004A69] group-hover:text-white transition-colors duration-300"
                style={{ fontSize: "32px" }}
              >
                {ind.icon}
              </span>
            </div>
            <h3 className="text-lg font-semibold text-[#004A69] mb-2">
              {ind.title}
            </h3>
            <p className="text-gray-500 text-sm leading-relaxed">{ind.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default IndustriesSection;