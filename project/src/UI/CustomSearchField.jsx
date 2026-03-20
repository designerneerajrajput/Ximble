import { useEffect, useState, useRef } from "react";

const CustomSearchField = ({
  label,
  options = [],
  required,
  isInvalid,
  ...props
}) => {
  const [open, setOpen] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [displayOptions, setDisplayOptions] = useState(options);
  const [focusFirstOption, setFocusFirstOption] = useState(false);
  const inputWrapperRef = useRef(null);
  const inputElemRef = useRef(null);
  const optionsRef = useRef([]);

  useEffect(() => {
    setDisplayOptions(options);
  }, [options]);

  useEffect(() => {
    if (inputValue === "") {
      setDisplayOptions(options);
    } else {
      setDisplayOptions(
        options.filter((item) =>
          item.toLowerCase().includes(inputValue.toLowerCase())
        )
      );
    }
  }, [inputValue, options]);

  useEffect(() => {
    optionsRef.current = [];
  }, [displayOptions]);

  useEffect(() => {
    if (
      focusFirstOption &&
      open &&
      displayOptions.length > 0 &&
      optionsRef.current[0]
    ) {
      optionsRef.current[0].focus();
      setFocusFirstOption(false);
    }
  }, [focusFirstOption, open, displayOptions]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        inputWrapperRef.current &&
        !inputWrapperRef.current.contains(event.target)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleInputChange = (e) => {
    setInputValue(e.target.value);
    setOpen(true);
  };

  const handleOptionClick = (option) => {
    setInputValue(option);
    setOpen(false);
    if (props.onChange) props.onChange(option);
  };

  const handleFocus = () => {
    setDisplayOptions(options);
    setOpen(true);
  };

  const handleInputKeyDown = (e) => {
    if (e.key === "ArrowDown" && displayOptions.length > 0) {
      e.preventDefault();
      setOpen(true);
      setFocusFirstOption(true);
    }
  };

  const handleOptionKeyDown = (idx) => (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (idx < displayOptions.length - 1 && optionsRef.current[idx + 1]) {
        optionsRef.current[idx + 1].focus();
      }
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (idx === 0) {
        inputElemRef.current.focus();
      } else if (optionsRef.current[idx - 1]) {
        optionsRef.current[idx - 1].focus();
      }
    } else if (e.key === "Enter") {
      e.preventDefault();
      handleOptionClick(displayOptions[idx]);
    }
  };

  return (
    <div className="relative w-full" ref={inputWrapperRef}>
      {label && (
        <label htmlFor={props.name} className="block text-gray-700 mb-2">
          {label}
          {required && <span className="text-red-500 ml-2">*</span>}
        </label>
      )}
      <div className="relative">
        <input
          id={props.name}
          name={props.name}
          ref={inputElemRef}
          value={inputValue}
          onChange={handleInputChange}
          onFocus={handleFocus}
          onKeyDown={handleInputKeyDown}
          autoComplete="off"
          className={`w-full px-4 py-2 rounded-lg border border-gray-400 focus:outline-none focus:ring-2 ${
            props.readOnly
              ? "bg-[#f8f8f8] text-gray-500 focus:outline-none cursor-default"
              : ""
          } ${
            isInvalid ? "focus:ring-red-500" : "focus:ring-teal-500"
          } flex items-center justify-between`}
          {...props}
        />
        {open && displayOptions.length > 0 && (
          <ul className="absolute z-10 w-full bg-white max-h-65 overflow-auto text-[#004a69] border border-gray-400 rounded-lg shadow mt-1">
            {displayOptions.map((option, idx) => (
              <li
                key={option}
                tabIndex={0}
                ref={(el) => (optionsRef.current[idx] = el)}
                onClick={() => handleOptionClick(option)}
                onKeyDown={handleOptionKeyDown(idx)}
                className="px-4 py-2 cursor-pointer hover:bg-[#004a693d] transition focus:bg-[#07a69963] focus:outline-none"
              >
                {option}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default CustomSearchField;
