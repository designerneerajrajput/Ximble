import React, { useEffect } from "react";
import InputField from "../../UI/InputField";
import useHttp, { baseURL } from "../../Hooks/useHttp";
import { toast } from "react-toastify";
const ContactUs = () => {
  const { data, error, loading, sendRequest } = useHttp({
    url: `${baseURL}/api/create-lead/`,
    method: "POST",
    headers: {
      // Add any custom headers if needed
    },
    body: {
      full_name: "",
      company: "",
      email: "",
      phone: "",
      description: "",
      deal_name: "",
    },
  });

  useEffect(() => {
    if (data) {
      toast.success("Success!!!");
    }
    if (error) {
      toast.error("Something went wrong!!!");
    }
  }, [error, data]);

  function formAction(fd) {
    const customerData = Object.fromEntries(fd.entries());

    sendRequest({
      body: {
        full_name: customerData.name,
        company: customerData.name,
        email: customerData.email,
        phone: customerData.phone,
        description: customerData.message || "",
        deal_name: "New Lead from " + customerData.name,
      },
    });
  }

  return (
    <div className="bg-white text-gray-800">
      {/* Top Section with Background Image */}
      <div
        className="relative bg-cover bg-right md:bg-center py-12 sm:py-16 md:py-24 text-white" /* Further adjusted padding & background position for mobile */
        style={{ backgroundImage: "url('/images/contact.png')" }}
      >
        <div className="absolute inset-0 bg-black opacity-30"></div>{" "}
        {/* Overlay for better text visibility */}
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Contact us</h1>
          <p className="text-lg md:text-xl">We'd Love to Hear From You!</p>
        </div>
      </div>

      {/* Main Content Section */}
      <div className="container mx-auto px-4 py-12 md:py-20">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
          {/* Left Column: Get in Touch & Form */}
          <div className="lg:w-2/3">
            <h2 className="text-4xl font-medium mb-4 text-[#004A69]">
              Get in Touch
            </h2>
            <p className="mb-6 text-base text-[#343434]">
              Have a shipment to plan, a partnership to explore, or just need
              guidance navigating your supply chain? Reach out to our team —
              we’re here to deliver solutions that keep your business moving.
            </p>
            <h3 className="text-xl font-medium mb-6 text-[#343434]">
              Send us a message
            </h3>
            <form className="space-y-6" action={formAction}>
              <div className="flex flex-col md:flex-row gap-6">
                <div className="flex-1">
                  <InputField label="Name" type="text" name="name" required />
                </div>
                <div className="flex-1">
                  <InputField label="Phone" type="tel" name="phone" required />
                </div>
              </div>
              <div>
                <InputField label="Email" type="email" name="email" required />
              </div>
              <div>
                <InputField textarea label="Message" name="message" />
              </div>
              <div>
                <button
                  type="submit"
                  className="inline-flex justify-center py-3 px-6 border border-transparent shadow-sm text-base font-medium rounded-md text-white bg-[#004A69] hover:bg-sky-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-600 cursor-pointer"
                >
                  Book a demo
                </button>
              </div>
            </form>
          </div>

          {/* Right Column: Contact Info */}
          <div className="lg:w-1/3 bg-[#07AB9A] text-white p-8 rounded-lg shadow-lg flex flex-col justify-between">
            <ul className="space-y-6">
              <li className="flex items-center">
                <img
                  src="/images/mail.png"
                  alt="mail"
                  className="mr-3 h-4 w-4 flex-shrink-0"
                />
                <span>support@ximble.in</span>
              </li>

              <li className="flex items-center">
                <img
                  src="/images/call.png"
                  alt="phone"
                  className="mr-3 h-4 w-4 flex-shrink-0"
                />
                <span>+91-9773993555</span>
              </li>
              <li className="flex items-center">
                <img
                  src="/images/world.png"
                  alt="globe"
                  className="mr-3 h-4 w-4 flex-shrink-0"
                />
                <span>www.ximble.com</span>
              </li>
              <li className="flex items-center">
                <img
                  src="/images/location.png"
                  alt="location"
                  className="mr-3 h-4 w-4 flex-shrink-0"
                />
                <span>
                  8th Floor, Magnum Tower 1, Sector 58, Gurugram, 122011 India
                </span>
              </li>
            </ul>
            {/* <div className="pt-6 flex justify-end items-center space-x-2 sm:space-x-3">
              <a href="#" className="hover:opacity-80">
                <img
                  src="/images/Facebook.png"
                  alt="Facebook"
                  className="h-4 w-2 sm:h-5 sm:w-4"
                />
              </a>
              <a href="#" className="hover:opacity-80">
                <img
                  src="/images/X.png"
                  alt="Twitter"
                  className="h-4 w-3 sm:h-5 sm:w-4"
                />
              </a>
              <a href="#" className="hover:opacity-80">
                <img
                  src="/images/Instagram.png"
                  alt="Instagram"
                  className="h-4 w-4 sm:h-5 sm:w-5"
                />
              </a>
              <a href="#" className="hover:opacity-80">
                <img
                  src="/images/LinkedIn-1.png"
                  alt="LinkedIn"
                  className="h-4 w-4 sm:h-5 sm:w-5"
                />
              </a>
            </div> */}
          </div>
        </div>
      </div>

      {/* Map Section */}
      <div className="container mx-auto px-4 pb-12 md:pb-20">
        <iframe
          src="https://maps.google.com/maps?q=28.411861,77.107977&t=&z=15&ie=UTF8&iwloc=&output=embed"
          className="w-full h-64 sm:h-80 md:h-96 rounded-lg"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Location Map"
        ></iframe>
      </div>
    </div>
  );
};

export default ContactUs;
