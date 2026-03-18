import React from "react";
import { SECTION_1_DESC, SECTION_1_TITLE } from "../../utils/constants";
import { mainAppBaseUrl } from "../../Hooks/useHttp";

const LogisticManagement = () => {
  return (
    <div
      className="relative text-white pt-12 pb-28 sm:pt-20 sm:pb-36 md:pt-24 md:pb-40 lg:pt-32 lg:pb-48 px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center min-h-[60vh] sm:min-h-[70vh] md:min-h-[500px] lg:min-h-[600px] bg-no-repeat bg-cover bg-[center_100%] -mb-16 z-10"
      style={{ backgroundImage: "url('/images/teal_gradient_blur.png')" }}
    >
      <div
        className="absolute inset-0 bg-no-repeat bg-contain sm:bg-cover bg-center opacity-40"
        style={{ backgroundImage: "url('/images/world_map_dotted.png')" }}
      ></div>
      <div className="relative z-10 container mx-auto text-center">
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 leading-tight">
          {SECTION_1_TITLE}
        </h1>
        <p className="text-base sm:text-lg md:text-xl lg:text-2xl mb-8 max-w-2xl mx-auto">
          {SECTION_1_DESC}
        </p>
        <div className="flex flex-col sm:flex-row justify-center items-center sm:space-x-6">
          <a
            href={`${mainAppBaseUrl}/login`}
            className="w-full bg-white text-teal-600 hover:bg-gray-100 sm:w-auto sm:text-blue-600 sm:hover:bg-gray-200 order-2 sm:order-1 font-semibold py-3 px-10 rounded-md transition duration-300 ease-in-out shadow-md hover:shadow-lg text-sm sm:text-base mt-4 sm:mt-0 cursor-pointer"
          >
            Register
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
  );
};

export default LogisticManagement;
