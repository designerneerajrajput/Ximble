import React, { useState } from "react";

const faqs = [
  {
    q: "What is a digital logistics platform?",
    a: "A digital logistics platform is a technology solution that helps businesses manage supply chain operations such as shipments, freight coordination, tracking, documentation, and delivery through one centralized system. Platforms like Ximble bring together logistics partners, shipment data, and operational workflows into a single dashboard.",
  },
  {
    q: "How does Ximble simplify supply chain management?",
    a: "Ximble simplifies supply chain management by providing a unified platform where businesses can coordinate shipments, track logistics operations in real time, manage compliance requirements, and streamline global trade processes from one system.",
  },
  {
    q: "What industries can benefit from Ximble's logistics platform?",
    a: "Ximble supports businesses across multiple industries including e-commerce, manufacturing, exporters and importers, and growing enterprises that need efficient supply chain and logistics management.",
  },
  {
    q: "Does Ximble support international trade and global shipping?",
    a: "Yes. Ximble enables businesses to manage international trade operations by coordinating logistics partners, handling compliance requirements, and providing visibility into global shipment movement.",
  },
  {
    q: "What is supply chain orchestration?",
    a: "Supply chain orchestration refers to the process of coordinating all supply chain activities — including suppliers, logistics partners, transportation, and deliveries — through a centralized system to ensure smooth and efficient operations.",
  },
];

const FAQSection = () => {
  const [open, setOpen] = useState(null);

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4 max-w-3xl">
        <div className="text-center mb-14">
          <p className="text-sm font-semibold uppercase tracking-widest text-[#0082b8] mb-2">
            Got Questions?
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-[#004A69] mb-4">
            Frequently Asked Questions
          </h2>
        </div>
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="border border-gray-200 rounded-xl overflow-hidden transition-all duration-300"
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex justify-between items-center px-6 py-5 text-left hover:bg-gray-50 transition-colors duration-200 cursor-pointer"
              >
                <span className="text-[#004A69] font-semibold pr-4">
                  {faq.q}
                </span>
                <span
                  className={`material-symbols-outlined text-[#0082b8] flex-shrink-0 transition-transform duration-300 ${
                    open === i ? "rotate-180" : ""
                  }`}
                >
                  expand_more
                </span>
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  open === i ? "max-h-60 pb-5" : "max-h-0"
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
    </section>
  );
};

export default FAQSection;