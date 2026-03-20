import React from "react";
import { mainAppBaseUrl } from "../../Hooks/useHttp";

const HeroSection = () => (
  <div
    className="relative text-white pt-12 pb-28 sm:pt-20 sm:pb-36 md:pt-24 md:pb-40 lg:pt-32 lg:pb-48 px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center min-h-[60vh] sm:min-h-[70vh] md:min-h-[500px] lg:min-h-[600px] bg-no-repeat bg-cover bg-[center_100%] -mb-16 z-10"
    style={{ backgroundImage: "url('/images/teal_gradient_blur.png')" }}
  >
    <div
      className="absolute inset-0 bg-no-repeat bg-contain sm:bg-cover bg-center opacity-40"
      style={{ backgroundImage: "url('/images/world_map_dotted.png')" }}
    />
    <div className="relative z-10 container mx-auto text-center">
      <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 leading-tight">
        Digital Platform for End-to-End
        <br />
        Global Logistics
      </h1>
      <p className="text-base sm:text-lg md:text-xl lg:text-2xl mb-4 max-w-3xl mx-auto text-white/90">
        Manage orders, shipments, warehousing, and supply chain operations from
        one unified digital platform.
      </p>
      <p className="text-sm sm:text-base md:text-lg mb-8 max-w-2xl mx-auto text-white/70">
        Ximble simplifies global logistics by combining supply chain
        orchestration, shipment coordination, and real-time visibility into one
        intelligent logistics platform.
      </p>
      <div className="flex flex-col sm:flex-row justify-center items-center sm:space-x-6">
        <button
          onClick={() => {
            const el = document.getElementById("assessment-section");
            if (el) el.scrollIntoView({ behavior: "smooth" });
          }}
          className="w-full bg-white text-[#004A69] hover:bg-gray-100 sm:w-auto order-2 sm:order-1 font-semibold py-3 px-10 rounded-md transition duration-300 ease-in-out shadow-md hover:shadow-lg text-sm sm:text-base mt-4 sm:mt-0 cursor-pointer"
        >
          Request a Demo
        </button>
        <a
          href={`${mainAppBaseUrl}/login`}
          className="w-full border-2 border-white text-white hover:bg-white hover:text-[#004A69] sm:w-auto order-1 sm:order-2 font-semibold py-3 px-10 rounded-md transition duration-300 ease-in-out shadow-md hover:shadow-lg text-sm sm:text-base cursor-pointer text-center"
        >
          Start Shipping
        </a>
      </div>
    </div>
  </div>
);

export default HeroSection;