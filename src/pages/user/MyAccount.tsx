import Tab from "../../lib/components/common/Tab";
import InputField from "../../lib/components/common/InputField";
import type { InputFieldProps } from "../../lib/components/common/InputField";
import { useState } from "react";

const MyAccount = () => {
  const [fullname, setFullname] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  //const edit = useState<boolean>(false)

  const fullnameField: InputFieldProps = {
    fieldName: "First name",
    type: "string",
    value: fullname,
    placeholder: "John",
    nameId: "firstname",
    onChange: (val) => setFullname(val),
    required: true,
  };
  const phoneField: InputFieldProps = {
    fieldName: "Phone number",
    type: "number",
    value: phone,
    placeholder: "Enter phone number",
    nameId: "phone",
    onChange: (val) => setPhone(val),
    required: true,
  };
  const emailField: InputFieldProps = {
    fieldName: "Email address",
    type: "email",
    value: email,
    placeholder: "john@example.com",
    nameId: "email",
    onChange: setEmail,
    required: true,
  };

  const passwordField: InputFieldProps = {
    fieldName: "Password",
    type: "password",
    value: password,
    placeholder: "••••••••",
    nameId: "password",
    onChange: setPassword,
    required: true,
  };

  return (
    <section className="max-w-[900px] w-full mx-auto  mb-10">
      <Tab />
      <div className="p-[30px] border border-border-color rounded-[24px] flex flex-col gap-[24px]">
        <div className="flex gap-[34px] items-center">
          <div className="w-[120px] h-[120px] rounded-full bg-primary"></div>
          <div>
            <button className="border border-primary text-primary text-button p-[14.5px] rounded-[100px]">
              upload Photo
            </button>
          </div>
        </div>

        <form action="" className="flex gap-[24px]">
          <InputField {...fullnameField} />
          <div className="mt-auto">
            <button className="border border-primary text-primary text-btn px-[32.5px] py-[20.5px]  rounded-[100px]">
              Edit
            </button>
          </div>
        </form>
        <form action="" className="flex gap-[24px]">
          <InputField {...phoneField} />
          <div className="mt-auto">
            <button className="border border-primary text-primary text-btn px-[32.5px] py-[20.5px]  rounded-[100px]">
              Edit
            </button>
          </div>
        </form>
        <form action="" className="flex gap-[24px]">
          <InputField {...emailField} />
          <div className="mt-auto">
            <button className="border border-primary text-primary text-btn px-[32.5px] py-[20.5px]  rounded-[100px]">
              Edit
            </button>
          </div>
        </form>
        <form action="" className="flex gap-[24px]">
          <InputField {...passwordField} />
          <div className="mt-auto">
            <button className="border border-primary text-primary text-btn px-[32.5px] py-[20.5px]  rounded-[100px]">
              Edit
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default MyAccount;
