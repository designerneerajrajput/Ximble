import { useEffect, useState } from "react";
import LoadingIndicator from "./LoadingIndicator";

const InputFieldNew = ({
  label,
  loader,
  value,
  required,
  isInvalid,
  helpText,
  ...props
}) => {
  const [inputValue, setInputValue] = useState("");

  useEffect(() => {
    if (value) {
      setInputValue(value);
    }
  }, [value]);

  let inputCss = "w-full px-4 py-2 border border-gray-400 rounded-lg";

  if (props.readOnly) {
    inputCss += " bg-[#f8f8f8] text-gray-500 focus:outline-none cursor-default";
  } else {
    inputCss +=
      " bg-white focus:outline-none focus:ring-2" +
      (isInvalid ? " focus:ring-red-500" : " focus:ring-teal-500");
  }

  const handleChange = (e) => {
    setInputValue(e.target.value);
  };

  return (
    <div className="relative w-full">
      {label && (
        <label htmlFor={props.name} className="block text-gray-700 mb-2">
          {label}
          {required && <span className="text-red-500 ml-2">*</span>}
          {helpText && (
            <span className="text-gray-400 text-xs ml-2">{helpText}</span>
          )}
        </label>
      )}
      {props.type === "text-area" ? (
        <textarea
          rows="3"
          className={`${inputCss}`}
          style={{ resize: "none" }}
          id={props.name}
          value={inputValue}
          onChange={handleChange}
          placeholder={label}
          required={required}
          {...props}
        />
      ) : (
        <>
          <input
            id={props.name}
            value={inputValue}
            onChange={handleChange}
            placeholder={label}
            className={`pr-8 ${inputCss}`}
            required={required}
            {...props}
          />
          {loader && (
            <span className="absolute right-2 bottom-0.5 transform -translate-y-1/2">
              <LoadingIndicator size={"5"} />
            </span>
          )}
        </>
      )}
    </div>
  );
};

export default InputFieldNew;
