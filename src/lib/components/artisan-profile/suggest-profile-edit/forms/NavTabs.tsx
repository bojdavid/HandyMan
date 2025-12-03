import { Plus } from "lucide-react";

const NavTabs = ({
  feildData,
  currentField,
}: {
  feildData: any;
  currentField: string;
}) => {
  return (
    <nav className="flex flex-row gap-[8px] md:gap-[14px] overflow-x-scroll">
      {feildData.map((field: any, idx: number) => (
        <button
          className={`border ${
            currentField == field.fieldName
              ? " border-primary text-primary "
              : " border-border-color text-subtext-color"
          } rounded-[6px] flex gap-[4px] md:gap-[10px] text-b2 items-center px-[8px] md:px-[14px] whitespace-nowrap`}
          key={idx}
          onClick={field.trigger}
        >
          {field.fieldName}
          {currentField == field.fieldName && <Plus />}
        </button>
      ))}
    </nav>
  );
};

export default NavTabs;
