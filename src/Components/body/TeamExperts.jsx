import React from "react";

const expertData = [
  {
    name: "Anshuman Singh",
    title: "Founder & CEO",
    description: [
      "Experienced in solution design and execution of end-to-end global logistics.",
      "MBA IIT Kanpur",
    ],
    image: "/images/Anshuman.png",
    linkedin: "/images/linkedIn.png",
    link: "https://www.linkedin.com/in/anshumanssingh/",
  },
  {
    name: "Akash Khattar",
    title: "Founder & CTO",
    description: [
      "Experienced in product and technology leadership with a focus on B2B supply chain, including both domestic and cross-border operations.",
    ],
    image: "/images/Akash.png",
    linkedin: "/images/linkedIn.png",
    link: "https://www.linkedin.com/in/akashkhattar/",
  },
];

const TeamExperts = () => {
  return (
    <div className="container mx-auto bg-[#D6EDEA99] p-6 sm:p-10 md:p-16 rounded-none sm:rounded-3xl border-1 border-[#07AB9A] my-10">
      <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 items-start">
        {/* Left Section: Title and Description */}
        <div className="lg:w-2/5 text-gray-700">
          <h2 className="text-3xl sm:text-4xl font-medium text-[#07AB9A] mb-12">
            A team of Experts
          </h2>
          <p className="text-base text-[#343434] sm:text-base mb-12">
            At Ximble, our team blends deep expertise in logistics, technology,
            and design to deliver smart, scalable solutions. With experience
            across industries and continents, we simplify complexity and drive
            innovation — helping your business move faster, smarter, and more
            efficiently.
          </p>
          <p className="text-base text-[#343434] font-medium sm:text-base">
            At Ximble, innovation isn’t just a buzzword – it’s our daily
            practice.
          </p>
        </div>

        {/* Right Section: Expert Cards */}
        <div className="lg:w-3/5 w-full space-y-8">
          {expertData.map((expert, index) => (
            <div
              key={index}
              className="relative bg-white p-6 rounded-2xl flex flex-col sm:flex-row items-start gap-6 max-w-2xl mx-auto" /* Changed items-center to items-start for mobile */
            >
              <img
                src={expert.image}
                alt={expert.name}
                className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 rounded-full object-cover flex-shrink-0 border-4 border-amber-300"
              />
              <div className="flex-grow text-left sm:pr-12 w-full">
                {" "}
                {/* Changed text-center to text-left for mobile */}
                <div className="mb-2">
                  <h3 className="text-lg sm:text-xl md:text-2xl font-semibold text-[#07AB9A]">
                    {expert.name}
                  </h3>
                  <p className="text-xs font-medium text-gray-500 md:mb-8">
                    {expert.title}
                  </p>
                </div>
                {expert.description.map((desc) => (
                  <p className="text-xs sm:text-xs text-gray-600">{desc}</p>
                ))}
              </div>
              <a
                href={expert.link} // Replace with actual LinkedIn profile URL
                target="_blank"
                rel="noopener noreferrer"
                className="absolute top-6 right-6"
              >
                <img
                  src={expert.linkedin}
                  alt="LinkedIn"
                  className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10"
                />
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TeamExperts;
