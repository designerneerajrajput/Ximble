import { toast } from "react-toastify";
// import useApi from "../../hooks/useApi";
import useHttp, { baseURL } from "../../Hooks/useHttp";
import InputField from "../../UI/InputField";
// import DestinationCodes from "./DestinationCode";
import { DestinationCodes } from "../../utils/constants";
import { useEffect, useState } from "react";
import RateList from "./RateList";
import CustomSearchField from "../../UI/CustomSearchField";
import { useNavigate } from "react-router";
import InputFieldNew from "../../UI/InputFieldNew";

const INFO = [
  "Disclaimer: The rates provided by this calculator are approximate and for informational purposes only.",
  "Contact Sales: For actual rates, please connect with our sales team at sales@ximble.in or register today.",
  "GST Information: The shown rates are exclusive of GST.",
  "Duties and Taxes: Destination duties and taxes will be calculated at actuals.",
];

const RateCalcComponent = () => {
  const { data, error, loading, sendRequest } = useHttp({
    url: `${baseURL}/api/fetch-air-rates/`,
    method: "POST",
  });
  const [ratesData, setRatesData] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    let toastId;
    if (loading) {
      toastId = toast.loading("Fetching Rates");
    } else {
      toast.dismiss();
      if (error) {
        toast.error("No rates found.");
      } else if (data?.status_code === 200) {
        setRatesData(data);
      }
    }

    return () => {
      if (toastId) toast.dismiss(toastId);
    };
  }, [loading, error, data]);

  const calculateRatesAction = (fd) => {
    if (ratesData) {
      setRatesData("");
      return;
    }

    const formData = Object.fromEntries(fd.entries());
    if (!formData["destination"]) {
      toast.error("Please select a destination.");
      document.getElementById("destination")?.focus();
      return;
    }

    let fieldArray = ["weight", "length", "width", "height"];
    for (const field of fieldArray) {
      formData[field] = formData[field].trim();
      if (!/^\d*(\.\d+)?$/.test(formData[field])) {
        toast.error(
          `Invalid ${field.replace(/\b\w/g, (c) => c.toUpperCase())}`
        );
        document.getElementById(field)?.focus();
        return;
      }
    }

    formData["destination"] = DestinationCodes.find(
      (region) =>
        region.name.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase()) ===
        formData["destination"]
    )?.isoCode;
    if (!formData["destination"]) {
      toast.error("No rates available for this country/region.");
      return;
    }
    sendRequest({ body: formData });
  };

  return (
    <div className="bg-[#f3f3f3] py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <form
          action={calculateRatesAction}
          className="bg-white p-6 sm:p-8 rounded-2xl shadow-lg"
        >
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#004a69]">
              Rate Calculator
            </h2>
            <span
              className="text-sm text-gray-600 hover:text-[#004a69] cursor-pointer"
              onClick={() => navigate("/contact-us")}
            >
              Need help?
            </span>
          </div>

          <div className="grid grid-cols-1 gap-y-10">
            <div>
              <label className="block text-sm font-medium text-[#004a69] mb-2">
                Country/Region<span className="text-red-500">*</span>
              </label>
              <CustomSearchField
                name="destination"
                placeholder="Select Country or Region"
                options={DestinationCodes.map((region) =>
                  region.name
                    .toLowerCase()
                    .replace(/\b\w/g, (c) => c.toUpperCase())
                ).sort()}
                required
                readOnly={ratesData}
                disabled={ratesData}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#004a69] mb-2">
                Actual Weight in kg<span className="text-red-500">*</span>
              </label>
              <InputFieldNew
                name="weight"
                placeholder="Enter Weight"
                readOnly={ratesData}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#004a69] mb-2">
                Dimensions<span className="text-red-500">*</span>
              </label>
              <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-2 space-y-2 sm:space-y-0">
                <InputFieldNew
                  name="length"
                  placeholder="Length in cm"
                  readOnly={ratesData}
                />
                <span className="text-gray-400 self-center">x</span>
                <InputFieldNew
                  name="width"
                  placeholder="Width in cm"
                  readOnly={ratesData}
                />
                <span className="text-gray-400 self-center">x</span>
                <InputFieldNew
                  name="height"
                  placeholder="Height in cm"
                  readOnly={ratesData}
                />
              </div>
            </div>
          </div>

          <div className="mt-8">
            <button
              type="submit"
              className="w-full bg-[#004a69] text-white py-3 px-4 rounded-lg font-semibold hover:bg-opacity-90 transition-colors disabled:opacity-50"
              disabled={loading}
            >
              {loading
                ? "Processing..."
                : ratesData
                ? "Calculate Again"
                : "Calculate Rates"}
            </button>
          </div>

          {!ratesData && (
            <div className="mt-8 text-xs text-gray-500 space-y-2">
              {INFO.map((info, index) => (
                <p key={index}>{info}</p>
              ))}
            </div>
          )}
        </form>

        {ratesData && (
          <div className="mt-8">
            <RateList data={ratesData?.response} />
          </div>
        )}
      </div>
    </div>
  );
};

export default RateCalcComponent;
