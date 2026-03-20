import React from "react";

const blogPosts = [
  {
    title: "Air Freight vs Ocean Freight",
    image: "/images/blog1.png",
    tag: "Shipping",
  },
  {
    title: "Digital Transformation in Logistics",
    image: "/images/blog2.png",
    tag: "Technology",
  },
  {
    title: "Understanding Global Supply Chains",
    image: "/images/blog3.png",
    tag: "Supply Chain",
  },
];

const InsightsSection = () => (
  <section className="bg-gray-50 py-16 md:py-24">
    <div className="container mx-auto px-4">
      <div className="text-center mb-14">
        <p className="text-sm font-semibold uppercase tracking-widest text-[#0082b8] mb-2">
          Stay Updated
        </p>
        <h2 className="text-3xl md:text-4xl font-bold text-[#004A69] mb-4">
          Insights from the World of Logistics
        </h2>
        <p className="text-gray-500 max-w-2xl mx-auto text-base leading-relaxed">
          Stay updated with the latest trends and strategies shaping global
          logistics and supply chain management.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {blogPosts.map((post, i) => (
          <div
            key={i}
            className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300 group"
          >
            <div className="overflow-hidden h-48">
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="p-6">
              <span className="inline-block text-xs font-semibold uppercase tracking-wider text-[#0082b8] bg-blue-50 px-3 py-1 rounded-full mb-3">
                {post.tag}
              </span>
              <h3 className="text-lg font-semibold text-[#004A69] mb-3">
                {post.title}
              </h3>
              <span className="inline-flex items-center text-[#0082b8] text-sm font-semibold group-hover:underline cursor-pointer">
                Read More
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                  className="ml-1"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default InsightsSection;