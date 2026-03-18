import React, { useState } from "react";

const Footer = () => {
  const [openSection, setOpenSection] = useState(null);

  const toggleSection = (section) => {
    setOpenSection(openSection === section ? null : section);
  };

  const footerSectionsDesktop = [
    {
      title: "Services",
      links: [
        {
          linkName: "Supply Chain Orchestration",
          link: "/supply-chain-orchestration",
        },
        {
          linkName: "Compliance Management",
          link: "/compliance-management",
        },
        {
          linkName: "Trade Enablement",
          link: "/trade-enablement",
        },
        {
          linkName: "Aggregation Platform",
          link: "/aggregation-platform",
        },
      ],
    },
    {
      title: "Company",
      links: [
        {
          linkName: "Contact Us",
          link: "/contact-us",
        },
        {
          linkName: "Rate Calculator",
          link: "/rate-calculator",
        },
      ],
    },
  ];

  const footerSectionsMobile = [
    {
      title: "Services",
      links: [
        {
          linkName: "Supply Chain Orchestration",
          link: "/supply-chain-orchestration",
        },
        {
          linkName: "Compliance Management",
          link: "/compliance-management",
        },
        {
          linkName: "Trade Enablement",
          link: "/trade-enablement",
        },
        {
          linkName: "Aggregation Platform",
          link: "/aggregation-platform",
        },
      ],
    },
    {
      title: "Company",
      links: [
        {
          linkName: "Contact Us",
          link: "/contact-us",
        },
        {
          linkName: "Rate Calculator",
          link: "/rate-calculator",
        },
      ],
    },
    {
      title: "Contact us",
      links: [
        {
          type: "email",
          text: "support@ximble.in",
          href: "mailto:support@ximble.in",
        },
        { type: "phone", text: "+91-9773993555", href: "tel:+919773993555" },
        { type: "location", text: "Gurugram" },
      ],
    },
    {
      title: "Policies",
      links: [
        {
          linkName: "Refund Policy",
          link: "/refund-policy",
        },
        {
          linkName: "Terms and Conditions",
          link: "/terms-and-conditions",
        },
        {
          linkName: "Privacy Policy",
          link: "/privacy-policy",
        },
      ],
    },
  ];

  return (
    <footer className="bg-[#1E1E1E] text-gray-300 py-8">
      {" "}
      {/* Desktop Footer */}
      <div className="hidden md:block">
        <div className="container mx-auto px-4">
          {" "}
          {/* Padding change */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            {" "}
            <div className="col-span-1 md:col-span-1">
              {" "}
              {/* Changed to 1 column span */}
              <div className="flex items-center mb-4">
                <img
                  src="/images/icon.svg"
                  alt="Ximble Logo"
                  className="h-8 w-8 mr-2 bg-white rounded-full p-1"
                />
                <span className="text-2xl font-semibold text-white">
                  ximble
                </span>
              </div>
            </div>
            {/* Columns for Services, Company */}
            {footerSectionsDesktop.map((section) => (
              <div key={section.title} className="col-span-1">
                <h5 className="font-semibold text-white mb-4">
                  {section.title}
                </h5>
                <ul className="space-y-2">
                  {section.links.map((link, index) => (
                    <li key={index}>
                      <a
                        href={link.link}
                        className="text-sm hover:text-white cursor-pointer"
                      >
                        {link.linkName}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            {/* Column 5: Contacts us */}
            <div className="col-span-1">
              <h5 className="font-semibold text-white mb-4">Contacts us</h5>
              <ul className="space-y-3">
                <li className="flex items-center text-sm">
                  <img
                    src="/images/mail.png"
                    alt="Mail"
                    className="h-4 w-4 mr-2"
                  />
                  <a
                    href="mailto:support@ximble.in"
                    className="hover:text-white"
                  >
                    support@ximble.in
                  </a>
                </li>
                <li className="flex items-center text-sm">
                  <img
                    src="/images/call.png"
                    alt="Contact"
                    className="h-4 w-4 mr-2"
                  />
                  <a href="tel:+919773993555" className="hover:text-white">
                    +91-9773993555
                  </a>
                </li>
                <li className="flex items-center text-sm">
                  <img
                    src="/images/location.png"
                    alt="Location"
                    className="h-4 w-4 mr-2"
                  />
                  Gurugram
                </li>
              </ul>
            </div>
          </div>
          <hr className="border-gray-700 my-8" />
          <div className="flex flex-col md:flex-row justify-between items-center text-sm">
            <p>&copy;2025 Ximble</p>
            <div className="mt-4 md:mt-0">
              <span>All Rights Reserved | </span>
              <a href="/refund-policy" className="hover:text-white underline">
                Refund Policy
              </a>{" "}
              |{" "}
              <a
                href="/terms-and-conditions"
                className="hover:text-white underline"
              >
                Terms and Conditions
              </a>{" "}
              |{" "}
              <a href="/privacy-policy" className="hover:text-white underline">
                Privacy Policy
              </a>
            </div>
          </div>
        </div>
      </div>
      {/* Mobile Footer */}
      <div className="md:hidden">
        <div className="container mx-auto px-4">
          {" "}
          {/* Padding change */}
          <div className="flex items-center mb-6">
            <img
              src="/images/icon.svg"
              alt="Ximble Logo"
              className="h-8 w-8 mr-2 bg-white rounded-full p-1"
            />
            <span className="text-2xl font-semibold text-white">ximble</span>
          </div>
          {footerSectionsMobile.map((section) => (
            <div
              key={section.title}
              className="mb-1 border-b border-gray-700 last:border-b-0"
            >
              <button
                onClick={() => toggleSection(section.title)}
                className="w-full flex justify-between items-center py-3 text-left font-medium text-white"
              >
                {section.title}
                <svg
                  className={`w-5 h-5 transform transition-transform duration-200 ${
                    openSection === section.title ? "rotate-180" : ""
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M19 9l-7 7-7-7"
                  ></path>
                </svg>
              </button>
              {openSection === section.title && (
                <ul className="pt-2 pb-3 pl-4 space-y-2">
                  {section.links.map((link, index) => (
                    <li key={index}>
                      {link.linkName ? (
                        <a
                          href={link.link}
                          className="text-sm hover:text-white"
                        >
                          {link.linkName}
                        </a>
                      ) : (
                        <div className="flex items-center text-sm">
                          {link.type === "email" && (
                            <img
                              src="/images/mail.png"
                              alt="Mail"
                              className="h-4 w-4 mr-2"
                            />
                          )}
                          {link.type === "phone" && (
                            <img
                              src="/images/call.png"
                              alt="Contact"
                              className="h-4 w-4 mr-2"
                            />
                          )}
                          {link.type === "location" && (
                            <img
                              src="/images/location.png"
                              alt="Location"
                              className="h-4 w-4 mr-2"
                            />
                          )}
                          <a href={link.href} className="hover:text-white">
                            {link.text}
                          </a>
                        </div>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
          <div className="flex justify-center space-x-6 my-8">
          </div>
          <p className="text-center text-sm">
            &copy;2025 Ximble, All Rights Reserved
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;