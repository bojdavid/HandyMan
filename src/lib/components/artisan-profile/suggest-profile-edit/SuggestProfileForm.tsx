import {
  X,
  MapPin,
  Phone,
  Camera,
  Briefcase,
  User,
  ChevronRight,
} from "lucide-react";
import type { LucideProps } from "lucide-react";
import NavTabs from "./forms/NavTabs";
import { useState } from "react";
import EditName from "./forms/EditName";
import EditContact from "./forms/EditContact";
import EditLocation from "./forms/EditLocation";
import EditPortfolio from "./forms/EditPortfolio";
import EditProfession from "./forms/EditProfession";

interface Unit {
  fieldName: string;
  value: string;
  icon: React.ComponentType<LucideProps>;
  trigger: () => void;
}

const SuggestProfileForm = ({ onClose }: { onClose: () => void }) => {
  const profileData: Unit[] = [
    {
      fieldName: "Name",
      value: "Jamil wasiu",
      icon: User,
      trigger: () => {
        setActiveField("Name");
        console.log("blah blah blah");
      },
    },
    {
      fieldName: "Occupation",
      value: "Carpenter",
      icon: Briefcase,
      trigger: () => {
        setActiveField("Occupation");
        console.log("blah blah blah");
      },
    },
    {
      fieldName: "Location",
      value: "Ketu, lagos",
      icon: MapPin,
      trigger: () => {
        setActiveField("Location");
        console.log("blah blah blah");
      },
    },
    {
      fieldName: "Contact info",
      value: "04024388888, 8838482",
      icon: Phone,
      trigger: () => {
        setActiveField("Contact info");
        console.log("blah blah blah");
      },
    },
    {
      fieldName: "Portfolio images",
      value: "Portfolio Images",
      icon: Camera,
      trigger: () => {
        setActiveField("Portfolio images");
        console.log("blah blah blah");
      },
    },
  ];
  const [activeField, setActiveField] = useState<
    | "Name"
    | "Portfolio images"
    | "Contact info"
    | "Location"
    | "Occupation"
    | ""
  >("");

  return (
    <section className="w-[700px] max-w-full px-[24px]">
      <header className="flex justify-between">
        <h3 className="text-h3">Suggest Profile Edit</h3>
        <button onClick={onClose}>
          <X />
        </button>
      </header>
      {activeField == "" && (
        <main className="flex flex-col">
          {profileData.map((unit, idx) => (
            <button
              className={` flex justify-between items-center text-b2 ${
                idx < profileData.length
                  ? " border-b border-border-color py-[31.5px] md:py-[50px]"
                  : ""
              }`}
              key={idx}
              onClick={unit.trigger}
            >
              <div className=" flex justify-start gap-[14px] items-center  ">
                <unit.icon className="text-primary" />
                {unit.value}
              </div>

              <ChevronRight />
            </button>
          ))}
        </main>
      )}
      {activeField !== "" && (
        <main className=" mt-[30px] md:mt-[50px] pb-5">
          <header className="flex flex-col gap-[30px] md:gap-[50px] mb-[14px] md:mb-[24px]">
            <NavTabs feildData={profileData} currentField={activeField} />
            <h4 className=" text-b2">{activeField}</h4>
          </header>
          {activeField == "Name" && <EditName />}
          {activeField == "Contact info" && <EditContact />}
          {activeField == "Location" && <EditLocation />}
          {activeField == "Occupation" && <EditProfession />}
          {activeField == "Portfolio images" && <EditPortfolio />}
        </main>
      )}
    </section>
  );
};

export default SuggestProfileForm;
