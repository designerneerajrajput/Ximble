import React, { useState, useRef } from "react";

const blogPostsData = [
  {
    id: 1,
    title: "Leveraging the new foreign trade policy",
    date: "June 22, 2024",
    imageUrl: "public/images/blog1.png",
  },
  {
    id: 2,
    title: "Leveraging the new foreign trade policy",
    date: "June 22, 2024",
    imageUrl: "public/images/blog2.png",
  },
  {
    id: 3,
    title: "Leveraging the new foreign trade policy",
    date: "June 22, 2024",
    imageUrl: "public/images/blog3.png",
  },
  // Add more blog posts if needed for carousel functionality
  {
    id: 4,
    title: "Another interesting blog post topic",
    date: "June 25, 2024",
    imageUrl: "public/images/blog1.png", // Placeholder, replace with actual image
  },
  {
    id: 5,
    title: "Exploring new logistics trends",
    date: "June 28, 2024",
    imageUrl: "public/images/blog2.png", // Placeholder, replace with actual image
  },
];

const BlogCard = ({ title, date, imageUrl }) => (
  <div className="bg-[#F6F6F6] rounded-xl shadow-sm p-5 flex flex-col justify-between min-w-[300px] md:min-w-0 md:w-full mx-2">
    <div>
      <button className="text-xs text-[#004A69] border border-[#004A69] rounded-full px-4 py-1 mb-3 hover:bg-[#004A69] hover:text-white transition-colors">
        View
      </button>
      <h3 className="text-lg font-medium text-[#004A69] mb-2">{title}</h3>
      <div className="flex items-center text-[#939393] text-xs mb-5">
        <span
          className="material-symbols-outlined mr-1"
          style={{ fontSize: "14px" }}
        >
          schedule
        </span>
        <span className="text-xs">{date}</span>
      </div>
    </div>
    <img
      src={imageUrl}
      alt={title}
      className="w-full h-48 object-cover rounded-md mt-auto"
    />
  </div>
);

const BlogSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0); // Used for both desktop and mobile
  const [mobileCurrentIndex, setMobileCurrentIndex] = useState(0);
  const touchStartXRef = useRef(null);
  const touchEndXRef = useRef(null);
  const minSwipeDistance = 50;

  // Desktop carousel logic
  const postsPerPage = 3;
  const desktopTotalPages = Math.ceil(blogPostsData.length / postsPerPage);

  const nextDesktopSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % desktopTotalPages);
  };

  const prevDesktopSlide = () => {
    setCurrentIndex(
      (prevIndex) => (prevIndex - 1 + desktopTotalPages) % desktopTotalPages
    );
  };

  const visibleDesktopPosts = blogPostsData.slice(
    currentIndex * postsPerPage,
    currentIndex * postsPerPage + postsPerPage
  );

  // Mobile swipe logic
  const handleTouchStart = (e) => {
    touchEndXRef.current = null;
    touchStartXRef.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e) => {
    if (touchStartXRef.current === null) {
      return;
    }
    touchEndXRef.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (touchStartXRef.current === null || touchEndXRef.current === null) {
      touchStartXRef.current = null;
      touchEndXRef.current = null;
      return;
    }
    const distance = touchStartXRef.current - touchEndXRef.current;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (isLeftSwipe) {
      setMobileCurrentIndex((prevIndex) =>
        prevIndex === blogPostsData.length - 1 ? 0 : prevIndex + 1
      );
    } else if (isRightSwipe) {
      setMobileCurrentIndex((prevIndex) =>
        prevIndex === 0 ? blogPostsData.length - 1 : prevIndex - 1
      );
    }
    touchStartXRef.current = null;
    touchEndXRef.current = null;
  };

  return (
    <section className="py-12 md:py-16">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-medium text-center mb-2 text-[#004A69]">
          From our blogs
        </h2>
        <h3 className="text-3xl md:text-4xl font-medium text-center mb-8 md:mb-12 text-[#004A69]">
          posts
        </h3>

        {/* Desktop View - Carousel */}
        <div className="hidden md:block relative">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {visibleDesktopPosts.map((post) => (
              <BlogCard key={post.id} {...post} />
            ))}
          </div>
          {blogPostsData.length > postsPerPage && (
            <div className="flex justify-center mt-8 space-x-3 items-center">
              <button
                onClick={prevDesktopSlide}
                className="p-2 rounded-full bg-white shadow-md hover:bg-gray-100 transition-colors disabled:opacity-50"
                disabled={currentIndex === 0}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 text-sky-700"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M10 19l-7-7m0 0l7-7m-7 7h18"
                  />
                </svg>
              </button>
              <button
                onClick={nextDesktopSlide}
                className="p-2 rounded-full bg-sky-700 text-white shadow-md hover:bg-sky-800 transition-colors disabled:opacity-50"
                disabled={currentIndex >= desktopTotalPages - 1}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M14 5l7 7m0 0l-7 7m7-7H3"
                  />
                </svg>
              </button>
            </div>
          )}
        </div>

        {/* Mobile View - Swipeable Cards */}
        <div className="md:hidden">
          <div
            className="relative overflow-hidden"
            style={{ touchAction: "pan-y" }}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            <div
              className="flex transition-transform duration-300 ease-in-out"
              style={{ transform: `translateX(-${mobileCurrentIndex * 100}%)` }}
            >
              {blogPostsData.map((post, index) => (
                <div key={post.id} className="w-full flex-shrink-0 px-2">
                  <BlogCard {...post} isActive={index === mobileCurrentIndex} />
                </div>
              ))}
            </div>
          </div>
          {blogPostsData.length > 1 && (
            <div className="flex justify-center mt-8 space-x-2">
              {" "}
              {/* Increased margin-top for dots */}
              {blogPostsData.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setMobileCurrentIndex(index)}
                  className={`w-2.5 h-2.5 rounded-full transition-colors duration-300 ${
                    mobileCurrentIndex === index
                      ? "bg-sky-700" // Active dot color
                      : "bg-gray-300 hover:bg-gray-400"
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
