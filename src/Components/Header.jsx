import React, { useState, useEffect, useRef } from "react";
import logo from "../../public/images/logoWhite.svg";
import { Link } from "react-router-dom";
import { mainAppBaseUrl } from "../Hooks/useHttp";

const serviceLinks = [
  { label: "Supply Chain Orchestration", path: "/supply-chain-orchestration" },
  { label: "Compliance Management", path: "/compliance-management" },
  { label: "Trade Enablement", path: "/trade-enablement" },
  { label: "Aggregation Platform", path: "/aggregation-platform" },
];

const Header = () => {
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const servicesDropdownRef = useRef(null);
  const mobileMenuRef = useRef(null);
  const mobileToggleRef = useRef(null);

  // Scroll shadow effect
  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close dropdowns on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      // Ignore clicks on the hamburger toggle
      if (
        mobileToggleRef.current &&
        mobileToggleRef.current.contains(event.target)
      )
        return;

      // If click is inside the desktop services dropdown, don't close anything
      if (
        servicesDropdownRef.current &&
        servicesDropdownRef.current.contains(event.target)
      )
        return;

      // If click is inside the mobile menu, don't close anything
      if (
        mobileMenuRef.current &&
        mobileMenuRef.current.contains(event.target)
      )
        return;

      // Click is outside everything — close all
      setIsServicesOpen(false);
      setIsMobileMenuOpen(false);
    };

    if (isServicesOpen || isMobileMenuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isServicesOpen, isMobileMenuOpen]);

  const toggleMobileMenu = () => {
    const next = !isMobileMenuOpen;
    setIsMobileMenuOpen(next);
    if (!next) {
      setIsServicesOpen(false);
    }
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
    setIsServicesOpen(false);
  };

  // Hamburger / Close icon
  const HamburgerIcon = ({ open }) => (
    <div className="w-6 h-5 flex flex-col justify-between cursor-pointer">
      <span
        className={`block h-0.5 bg-white rounded-full transition-all duration-300 origin-left ${
          open ? "rotate-45 translate-y-[-1px]" : ""
        }`}
      />
      <span
        className={`block h-0.5 bg-white rounded-full transition-all duration-300 ${
          open ? "opacity-0 translate-x-2" : ""
        }`}
      />
      <span
        className={`block h-0.5 bg-white rounded-full transition-all duration-300 origin-left ${
          open ? "-rotate-45 translate-y-[1px]" : ""
        }`}
      />
    </div>
  );

  // Chevron icon
  const ChevronIcon = ({ open }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2.5}
      className={`ml-1 transition-transform duration-200 ${
        open ? "rotate-180" : ""
      }`}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
    </svg>
  );

  return (
    <header
      className={`bg-[#004A69] text-white sticky top-0 z-50 transition-shadow duration-300 ${
        isScrolled ? "shadow-lg shadow-black/20" : ""
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link to="/home" className="flex-shrink-0">
            <img src={logo} alt="Logo" className="h-8 md:h-9 w-auto" />
          </Link>

          {/* ── Desktop Nav ── */}
          <nav className="hidden md:flex items-center space-x-1">
            <Link
              to="/home"
              className="px-4 py-2 rounded-lg text-sm font-medium hover:bg-white/10 transition-colors duration-200"
            >
              Home
            </Link>

            <Link
              to="/about"
              className="px-4 py-2 rounded-lg text-sm font-medium hover:bg-white/10 transition-colors duration-200"
            >
              About
            </Link>

            <Link
              to="/track"
              className="px-4 py-2 rounded-lg text-sm font-medium hover:bg-white/10 transition-colors duration-200"
            >
              Track
            </Link>

            {/* Services Dropdown */}
            <div className="relative" ref={servicesDropdownRef}>
              <button
                onClick={() => setIsServicesOpen(!isServicesOpen)}
                className="flex items-center px-4 py-2 rounded-lg text-sm font-medium hover:bg-white/10 transition-colors duration-200 cursor-pointer"
              >
                Services <ChevronIcon open={isServicesOpen} />
              </button>
              {isServicesOpen && (
                <ul className="absolute left-0 mt-2 w-64 bg-[#003854] border border-white/10 rounded-xl shadow-2xl py-2 z-50">
                  {serviceLinks.map((item) => (
                    <li key={item.path}>
                      <Link
                        to={item.path}
                        onClick={() => setIsServicesOpen(false)}
                        className="block px-4 py-2.5 text-sm text-white/80 hover:text-white hover:bg-white/10 transition-colors duration-150"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <Link
              to="/contact-us"
              className="px-4 py-2 rounded-lg text-sm font-medium hover:bg-white/10 transition-colors duration-200"
            >
              Contact Us
            </Link>
          </nav>

          {/* Desktop Login Button */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href={`${mainAppBaseUrl}/login`}
              className="border-2 border-white/80 text-white text-sm font-semibold py-2 px-6 rounded-lg hover:bg-white hover:text-[#004A69] transition-all duration-300"
            >
              Log in
            </a>
          </div>

          {/* ── Mobile: Login + Hamburger ── */}
          <div className="md:hidden flex items-center gap-3">
            <a
              href={`${mainAppBaseUrl}/login`}
              className="border-2 border-white/80 text-white text-xs font-semibold py-1.5 px-4 rounded-lg hover:bg-white hover:text-[#004A69] transition-all duration-300"
            >
              Log in
            </a>

            <button
              ref={mobileToggleRef}
              onClick={toggleMobileMenu}
              className="p-1.5 rounded-lg hover:bg-white/10 transition-colors duration-200 focus:outline-none cursor-pointer"
              aria-label="Toggle menu"
            >
              <HamburgerIcon open={isMobileMenuOpen} />
            </button>
          </div>
        </div>
      </div>

      {/* ── Mobile Menu Drawer ── */}
      <div
        ref={mobileMenuRef}
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          isMobileMenuOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="bg-[#003854] border-t border-white/10 px-4 py-4 space-y-1">
          <Link
            to="/home"
            onClick={closeMobileMenu}
            className="block py-2.5 px-3 rounded-lg text-sm font-medium hover:bg-white/10 transition-colors duration-200"
          >
            Home
          </Link>

          <Link
            to="/about"
            onClick={closeMobileMenu}
            className="block py-2.5 px-3 rounded-lg text-sm font-medium hover:bg-white/10 transition-colors duration-200"
          >
            About
          </Link>

          <Link
            to="/track"
            onClick={closeMobileMenu}
            className="block py-2.5 px-3 rounded-lg text-sm font-medium hover:bg-white/10 transition-colors duration-200"
          >
            Track
          </Link>

          {/* Mobile Services Dropdown */}
          <div>
            <button
              onClick={() => setIsServicesOpen(!isServicesOpen)}
              className="w-full flex justify-between items-center py-2.5 px-3 rounded-lg text-sm font-medium hover:bg-white/10 transition-colors duration-200 cursor-pointer"
            >
              Services <ChevronIcon open={isServicesOpen} />
            </button>
            {isServicesOpen && (
              <ul className="mt-1 ml-3 border-l border-white/20 pl-3 space-y-1">
                {serviceLinks.map((item) => (
                  <li key={item.path}>
                    <Link
                      to={item.path}
                      onClick={closeMobileMenu}
                      className="block py-2 px-3 text-sm text-white/70 hover:text-white hover:bg-white/10 rounded-lg transition-colors duration-150"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <Link
            to="/contact-us"
            onClick={closeMobileMenu}
            className="block py-2.5 px-3 rounded-lg text-sm font-medium hover:bg-white/10 transition-colors duration-200"
          >
            Contact Us
          </Link>

          {/* Mobile Login */}
          <div className="pt-3 border-t border-white/10 space-y-2">
            <a
              href={`${mainAppBaseUrl}/login`}
              className="block text-center w-full border-2 border-white/80 text-white text-sm font-semibold py-2.5 px-6 rounded-lg hover:bg-white hover:text-[#004A69] transition-all duration-300"
            >
              Log in
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;