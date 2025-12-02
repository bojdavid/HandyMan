import InputField from "../../lib/components/common/InputField"
import type { InputFieldProps } from "../../lib/components/common/InputField";
import { type FormEvent, useState } from "react";

const AddArtisan = () => {

  const [loading, setLoading] = useState(false);
  //const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    firstname:'', lastname:'', phone:'', alternativePhone:'', email:'',  profession:'', country:'', state:'', city:'', town:'',address:'', profile:'', portfolioImages:[], isMine:false
  })

  const firstnameField: InputFieldProps = {
    fieldName: 'First name',
    type: 'string',
    value: formData.firstname,
    placeholder: 'John',
    nameId: 'firstname',
    onChange: (val) => setFormData((prev:any) => ({ ...prev, firstname: val })),
    required: true
  };

    const lastnameField: InputFieldProps = {
    fieldName: 'Last name',
    type: 'string',
    value: formData.lastname,
    placeholder: 'John',
    nameId: 'lastname',
    onChange: (val) => setFormData((prev:any) => ({ ...prev, lastname: val })),
    required: true
  };

    const phoneField: InputFieldProps = {
    fieldName: 'Phone Number',
    type: 'number',
    value: formData.phone,
    placeholder: ' Enter Phone Numbeer',
    nameId: 'phone',
    onChange: (val) => setFormData((prev:any) => ({ ...prev, phone: val })),
    required: true
  };

    const alternativePhoneField: InputFieldProps = {
    fieldName: 'Alternative Phone Number',
    type: 'number',
    value: formData.alternativePhone,
    placeholder: 'enter alternative phone number',
    nameId: 'alternativePhone',
    onChange: (val) => setFormData((prev:any) => ({ ...prev, alternativePhone: val })),
    required: true
  };

    const emailField: InputFieldProps = {
    fieldName: 'Email',
    type: 'email',
    value: formData.email,
    placeholder: 'Enter Email',
    nameId: 'firstname',
    onChange: (val) => setFormData((prev:any) => ({ ...prev, email: val })),
    required: true
  };


  const handleSubmit = async (e: FormEvent) => {
      e.preventDefault();
      setLoading(true);
      //setError(null);
  
      try {
        //await signUp(formData);
        //navigate("/");
        
      } catch (err) {
        //setError("Login failed. Check your credentials.");
        console.error(err);
      } finally {
        console.log(formData)
        setTimeout(()=>{

          setLoading(false);
        },1000)
      }
    };


  return (
    <section className="max-w-[800px] w-full mx-auto my-[40px] md:my-[100px] ">
      <h2 className="text-h2">
        Add Artisan
      </h2>

      <form action="" className="mt-[24px] mt-[50px] flex flex-col gap-[24px] md:gap-[50px]" onSubmit={handleSubmit}>
        <div className="flex gap-[30px]">
          <InputField {...firstnameField}/>
          <InputField {...lastnameField}/>
        </div>
          <InputField {...phoneField}/>
          <InputField {...alternativePhoneField}/>
          <InputField {...emailField}/>

          <div className="text-subtext-color text-b3">
            <input type="checkbox" className="rounded-[4px]" /> this artisan profile belongs to me
          </div>
          <button type="submit" className="rounded-[1000px]  bg-primary text-white py-[20.5px] text-btn"
          disabled={loading} >

                  {loading ? "Createing Artisan Profile..." : "Create An Artisan Profile"}
                    
            </button>
      </form>
    </section>
  )
}

export default AddArtisan