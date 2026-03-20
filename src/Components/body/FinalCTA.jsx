import React from "react";

const FinalCTA = () => (
  <section className="bg-[#004A69] py-16 md:py-20">
    <div className="container mx-auto px-4 text-center">
      <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
        Ready to Transform Your Logistics Operations?
      </h2>
      <p className="text-white/80 max-w-2xl mx-auto mb-8 text-base md:text-lg leading-relaxed">
        Gain full visibility and control over your logistics processes with
        Ximble's digital supply chain platform.
      </p>
      <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
        <button
          onClick={() => {
            const el = document.getElementById("assessment-section");
            if (el) el.scrollIntoView({ behavior: "smooth" });
          }}
          className="bg-white text-[#004A69] hover:bg-gray-100 font-semibold py-3 px-10 rounded-md transition duration-300 ease-in-out shadow-md hover:shadow-lg text-sm sm:text-base cursor-pointer"
        >
          Request Demo
        </button>
        <button
          onClick={() => {
            const el = document.getElementById("assessment-section");
            if (el) el.scrollIntoView({ behavior: "smooth" });
          }}
          className="border-2 border-white text-white hover:bg-white hover:text-[#004A69] font-semibold py-3 px-10 rounded-md transition duration-300 ease-in-out shadow-md hover:shadow-lg text-sm sm:text-base cursor-pointer"
        >
          Contact Our Team
        </button>
      </div>
    </div>
  </section>
);

export default FinalCTA;