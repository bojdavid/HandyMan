import { ChevronDown } from "lucide-react";

export interface SelectBoxProps {
  values: any[];
  setValue: (e: any) => void;
  placeholderText: string;
  value: string;
  label: string;
  disabled?: boolean;
  required?: boolean;
}

const SelectBox = ({
  label,
  values,
  setValue,
  value,
  placeholderText,
}: SelectBoxProps) => {
  return (
    <fieldset className="w-full flex flex-col  text-b3 gap-[8px] md:gap-[14px] text-subtext-color  relative ">
      <label className="">{label}</label>
      <select
        className="py-[15px] md:py-[27px] px-[24px] md:px-[40px] border-1 border-border-color  rounded-[1000px] appearance-none "
        value={value}
        onChange={(e) => setValue(e.target.value)}
      >
        <option value="" disabled>
          {placeholderText}
        </option>
        {values.map((val, idx) => (
          <option value={val} key={idx}>
            {val}
          </option>
        ))}
      </select>
      <ChevronDown className="absolute top-[50%] md:top-[60%] right-5" />
    </fieldset>
  );
};

export default SelectBox;
