import InputField, { type InputFieldProps } from "../common/InputField";
import { useState } from "react";
import type { FormEvent } from "react";
import SubmitButton from "../common/SubmitButton";
import { X, Info } from "lucide-react";

const AlmostDone = ({ onClose }: { onClose: () => void }) => {
  const [showInfo, setShowInfo] = useState<boolean>(true);
  const [loading, setLoading] = useState<boolean>(false);
  const [formData, setFormData] = useState({
    firstname: "",
    lastname: "",
    email: "",
  });

  const firstnameField: InputFieldProps = {
    fieldName: "What is you first name",
    type: "string",
    value: formData.firstname,
    placeholder: "Enter first name",
    nameId: "firstname",
    onChange: (val) =>
      setFormData((prev: any) => ({ ...prev, firstname: val })),
    required: true,
  };
  const lastnameField: InputFieldProps = {
    fieldName: "What is your last name",
    type: "string",
    value: formData.lastname,
    placeholder: "Enter last name",
    nameId: "lasdtname",
    onChange: (val) => setFormData((prev: any) => ({ ...prev, lastname: val })),
    required: true,
  };
  const emailField: InputFieldProps = {
    fieldName: "Your email Address",
    type: "email",
    value: formData.email,
    placeholder: "johndoe@email.com",
    nameId: "email",
    onChange: (val) => setFormData((prev: any) => ({ ...prev, email: val })),
    required: true,
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    //const formData = new FormData(e.currentTarget);
    //setError(null);

    try {
      //await signUp(formData);
      //navigate("/");
    } catch (err) {
      //setError("Login failed. Check your credentials.");
      console.error(err);
    } finally {
      console.log(formData);
      setTimeout(() => {
        setLoading(false);
      }, 1000);
    }
  };

  return (
    <div className="px-[24px] mb-5">
      <div className="relative">
        <header className="flex justify-between mb-[30px] md:mb-[50px]">
          <div className="flex gap-[14px]">
            <h3 className="text-h3">Almost Done</h3>
            <button
              className="text-primary"
              onClick={() => setShowInfo(!showInfo)}
            >
              <Info />
            </button>
          </div>
          <button
            onClick={onClose}
            className="w-[30px] h-[30px] rounded-full border border-border-color flex justify-center items-center"
          >
            <X />
          </button>
        </header>
        {showInfo && (
          <div className=" absolute max-w-[591px] w-full p-[14px] text-12px md:text-[18px] text-primary bg-[#E6F4F4] z-40 border border-primary/50 rounded-[24px] top-10">
            <button
              onClick={() => setShowInfo(false)}
              className="float-right text-red-500"
            >
              <X />
            </button>
            <p className=" ">
              We ask for your name and email so we know who added this artisan.
              This helps keep the directory accurate and trustworthy. Your
              details won't be shared with the artisan
            </p>
          </div>
        )}
      </div>
      <form
        action=""
        onSubmit={handleSubmit}
        className="flex flex-col gap-[24px]"
      >
        <div className="flex flex-col md:flex-row gap-[24px]">
          <InputField {...firstnameField} />
          <InputField {...lastnameField} />
        </div>
        <InputField {...emailField} />
        <SubmitButton
          submissionLoading={loading}
          initialText="Create artisan profile"
          isSubmittingText="Creating Artisan Profile"
        />
      </form>
    </div>
  );
};

export default AlmostDone;
