import Tab from "../../lib/components/common/Tab"
import InputField from "../../lib/components/common/InputField"
import type { InputFieldProps } from "../../lib/components/common/InputField";
import { useState } from "react";

const MyAccount = () => {
  const [fullname, setFullname] = useState<string>("")

   const firstnameField: InputFieldProps = {
      fieldName: 'First name',
      type: 'string',
      value: fullname,
      placeholder: 'John',
      nameId: 'firstname',
      onChange: (val) => setFullname(val),
      required: true
    };
    


  return (
    <section className="max-w-[900px] w-full mx-auto ">
      <Tab />
      <div className="p-[30px] border border-border-color rounded-[24px] flex flex-col gap-[24px]">
          <div className="flex gap-[34px] items-center">
            <div className="w-[120px] h-[120px] rounded-full bg-primary"></div>
            <div>
              <button className="border border-primary text-primary text-button p-[14.5px] rounded-[100px]">upload Photo</button>
            </div>
          </div>

          <form action="" className="flex gap-[24px]">
            <InputField {...firstnameField}/>
            <div className="mt-auto">
              <button className="border border-primary text-primary text-btn px-[32.5px] py-[20.5px]  rounded-[100px]">
                Edit
              </button>
            </div>
          </form>
          <form action="" className="flex gap-[24px]">
            <InputField {...firstnameField}/>
            <div className="mt-auto">
              <button className="border border-primary text-primary text-btn px-[32.5px] py-[20.5px]  rounded-[100px]">
                Edit
              </button>
            </div>
          </form>
          <form action="" className="flex gap-[24px]">
            <InputField {...firstnameField}/>
            <div className="mt-auto">
              <button className="border border-primary text-primary text-btn px-[32.5px] py-[20.5px]  rounded-[100px]">
                Edit
              </button>
            </div>
          </form>
          <form action="" className="flex gap-[24px]">
            <InputField {...firstnameField}/>
            <div className="mt-auto">
              <button className="border border-primary text-primary text-btn px-[32.5px] py-[20.5px]  rounded-[100px]">
                Edit
              </button>
            </div>
          </form>
      </div>
    </section>
  )
}

export default MyAccount