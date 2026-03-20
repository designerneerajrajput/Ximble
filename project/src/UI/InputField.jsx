import { useState } from "react";

const InputField = ({ label, textarea, ...props }) => {
  const [inputValue, setInputValue] = useState("");

  const cssClass = "pl-18 mt-1 block w-full border border-gray-300 rounded-md p-2 bg-white font-sans text-gray-700 focus:outline-3 focus:outline-[#315564]"

  const handleChange = (e) => {
    setInputValue(e.target.value);
  };

  return (
    <div className="relative">
      {!textarea ? (
        <input
          className={cssClass}
          id={props.name}
          value={inputValue}
          onChange={handleChange}
          {...props}
        />
      ) : (
        <textarea
          rows="3"
          className={cssClass}
          style={{resize:"none"}}
          id={props.name}
          value={inputValue}
          onChange={handleChange}
          {...props}
        ></textarea>
      )}
      <label
          htmlFor={props.name}
          className={`absolute font-sans left-2 transform ${textarea?"top-2 translate-y-1":"top-1/2 -translate-y-1/2"} text-[#004a69] text-sm`}
        >
          {label}{props.required && <span className="text-red-500 pl-0.5">*</span>}
        </label>
    </div>
  );
};

export default InputField;
