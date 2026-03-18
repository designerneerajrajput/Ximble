import React from "react";

const WhoAreWe = () => {
  return (
    <section
      className="relative py-16 border border-white rounded-3xl mx-4 bg-[#004A6914]"
      // style={{
      //   backgroundImage: "url('/images/vector-bg.png')",
      //   backgroundSize: "30%",
      //   backgroundPosition: "right center",
      //   backgroundRepeat: "no-repeat",
      // }}
    >
      {/* Semi-transparent overlay */}
      <div
        className="absolute inset-0 bg-[#004A6914] opacity-40 border border-white rounded-3xl"
        style={{
          backgroundImage: "url('/images/vector-bg.png')",
          backgroundSize: "30%",
          backgroundPosition: "right center",
          backgroundRepeat: "no-repeat",
        }}
      ></div>
      <div className="container mx-auto px-4 text-center relative z-10">
        <h2 className="text-4xl font-bold text-[#004A69] mb-4">Who We are 2</h2>
        <p className="text-lg text-[#004A69] mb-12 max-w-6xl mx-auto">
          A global logistics company focused on simplifying exports through
          smart, tech-driven solutions. By streamlining shipments across air,
          sea, and land, we help businesses move faster, smarter, and with
          confidence.
        </p>
        {/* Placeholder for images */}
        <div className="relative mt-12 flex justify-center items-center">
          {/* Replace with actual image paths */}
          <img
            src="/images/desktop-3.jpg"
            alt="Dashboard view 3"
            className="absolute w-full max-w-3xl transform  translate-x-24 md:translate-x-40 lg:translate-x-90 shadow-xl rounded-lg hidden md:block scale-50"
          />
          <img
            src="/images/desktop-1.jpg"
            alt="Dashboard view 1"
            className="relative w-full max-w-3xl shadow-xl rounded-2xl z-10 scale-80"
          />
          <img
            src="/images/desktop-2.jpg"
            alt="Dashboard view 2"
            className="absolute w-full max-w-3xl transform -translate-x-24 md:-translate-x-40 lg:-translate-x-90 shadow-xl rounded-lg hidden md:block scale-50"
          />
        </div>
      </div>
    </section>
  );
};

export default WhoAreWe;
