import { useState } from "react";
import { EyeOff, Eye } from "lucide-react";

export interface InputFieldProps {
  fieldName: string;
  type: "number" | "string" | "password" | "email" | "date";
  value: string | number;
  placeholder?: string;
  nameId: string; //this would be used as the ID
  onChange: (e: string) => void;
  required: boolean;
}

const InputField = ({
  fieldName,
  type,
  value,
  placeholder = "enter a value",
  nameId,
  required = true,
  onChange,
}: InputFieldProps) => {
  if (type == "password") {
    const [isVisible, setIsVisible] = useState(false);
    return (
      <fieldset className="w-full flex flex-col  text-b3 gap-[8px] md:gap-[14px] ">
        <label htmlFor={nameId} className="text-subtext-color">
          {fieldName}
        </label>
        <div className="flex border-1 border-border-color  rounded-[1000px] text-b3 focus-within:border-primary focus-within:ring-2 focus-within:ring-teal-50 focus-within:ring-opacity-50 transition-all duration-200 px-[24px] md:px-[40px]">
          <input
            name={nameId}
            onChange={(e) => onChange(e.target.value)}
            type={isVisible ? "text" : "password"}
            value={value}
            placeholder={placeholder}
            required
            className="py-[15px] md:py-[27px]   placeholder:text-subtext-color flex-1  focus:outline-none bg-transparent"
          />
          <button
            type="button"
            onClick={() => setIsVisible((prev) => !prev)}
            className="text-subtext-color hover:primary transition-colors duration-150 p-1"
            aria-label={isVisible ? "Hide password" : "Show password"}
            //disabled={disabled}
          >
            {isVisible ? <EyeOff /> : <Eye />}
          </button>
        </div>
      </fieldset>
    );
  }
  return (
    <fieldset className="w-full flex flex-col   text-b3 gap-[8px] md:gap-[14px] min-w-[100px]">
      <label htmlFor={nameId} className="text-subtext-color">
        {fieldName}
      </label>
      <input
        name={nameId}
        onChange={(e) => onChange(e.target.value)}
        type={type}
        value={value}
        placeholder={placeholder}
        required={required}
        className="py-[15px] md:py-[27px] px-[24px] md:px-[40px] border-1 border-border-color  rounded-[1000px] placeholder:text-subtext-color "
      />
    </fieldset>
  );
};

export default InputField;
