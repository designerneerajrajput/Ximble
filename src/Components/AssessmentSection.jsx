import { toast } from "react-toastify";
import { useEffect } from "react"; // Import useEffect
import useHttp, { baseURL } from "../Hooks/useHttp";
import InputField from "../UI/InputField";

const AssessmentSection = () => {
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
    <section
      id="assessment-section"
      className="container mx-auto py-8 md:py-16 my-10"
    >
      <div
        className="p-6 md:p-10 lg:p-16 flex flex-col md:flex-row justify-between items-start gap-8 md:gap-12 md:rounded-2xl"
        style={{
          backgroundImage:
            "linear-gradient(rgba(225, 225, 225, 0.95), rgba(230, 232, 233, 0.95)), url('/images/assesment-bg.jpeg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Left Part - Text */}
        <div className="w-full pt-4 md:w-2/5 flex flex-col text-center md:text-left space-y-6">
          <h2 className="text-3xl md:text-4xl font-medium text-[#004A69]">
            Book a free <br /> Assessment
          </h2>
          <p className="text-[#343434] text-sm md:text-base">
            Have a shipment to plan, a partnership to explore, or just need
            guidance navigating your supply chain? Reach out to our team — we’re
            here to deliver solutions that keep your business moving.
          </p>
        </div>

        {/* Right Part - Form */}
        <div className="w-full md:w-1/2 p-2 md:p-4">
          <form className="space-y-6" action={formAction}>
            <InputField label="Name" type="text" name="name" required />
            <InputField label="Email" type="email" name="email" required />
            <InputField label="Phone" type="tel" name="phone" required />
            <InputField textarea label="Message" name="message" />

            <button
              className="w-full bg-[#004a69] text-white py-3 px-4 rounded-lg hover:bg-sky-800 transition duration-300 ease-in-out cursor-pointer"
              disabled={loading}
            >
              {loading ? "Sending request..." : "Book a demo"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default AssessmentSection;
