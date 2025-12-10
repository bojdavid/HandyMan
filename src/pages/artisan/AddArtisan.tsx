import InputField from "../../lib/components/common/InputField";
import type { InputFieldProps } from "../../lib/components/common/InputField";
import { type FormEvent, useState } from "react";
import SelectBox, {
  type SelectBoxProps,
} from "../../lib/components/common/SelectBox";
import AddImage from "../../lib/components/common/AddImage";
import {
  getProfessions,
  getCountry,
  getCity,
  getState,
  getTown,
} from "../../lib/api/data";

//import ModalDesktop from "../../lib/components/common/modals/ModalDesktop.tsx";
//import ModalMobile from "../../lib/components/common/modals/ModalMobile.tsx";

import ModalDesktop_ from "../../lib/components/common/modals/ModalDesktop_";
import ModalMobile_ from "../../lib/components/common/modals/ModalMobile_";

import AlmostDone from "../../lib/components/add-artisan/AlmostDone";
import { useAuthStore } from "../../lib/hooks/useAuth";

const AddArtisan = () => {
  const isAuth = useAuthStore((state) => state.isAuth);
  const [loading, setLoading] = useState(false);
  //const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    firstname: "",
    lastname: "",
    phone: "",
    alternativePhone: "",
    email: "",
    profession: "",
    country: "",
    state: "",
    city: "",
    town: "",
    address: "",
    profile: "",
    portfolioImages: [],
    isMine: false,
  });

  const firstnameField: InputFieldProps = {
    fieldName: "First name",
    type: "string",
    value: formData.firstname,
    placeholder: "John",
    nameId: "firstname",
    onChange: (val) =>
      setFormData((prev: any) => ({ ...prev, firstname: val })),
    required: true,
  };

  const lastnameField: InputFieldProps = {
    fieldName: "Last name",
    type: "string",
    value: formData.lastname,
    placeholder: "John",
    nameId: "lastname",
    onChange: (val) => setFormData((prev: any) => ({ ...prev, lastname: val })),
    required: true,
  };

  const phoneField: InputFieldProps = {
    fieldName: "Phone Number",
    type: "number",
    value: formData.phone,
    placeholder: " Enter Phone Numbeer",
    nameId: "phone",
    onChange: (val) => setFormData((prev: any) => ({ ...prev, phone: val })),
    required: true,
  };

  const alternativePhoneField: InputFieldProps = {
    fieldName: "Alternative Phone Number",
    type: "number",
    value: formData.alternativePhone,
    placeholder: "enter alternative phone number",
    nameId: "alternativePhone",
    onChange: (val) =>
      setFormData((prev: any) => ({ ...prev, alternativePhone: val })),
    required: true,
  };

  const emailField: InputFieldProps = {
    fieldName: "Email",
    type: "email",
    value: formData.email,
    placeholder: "Enter Email",
    nameId: "firstname",
    onChange: (val) => setFormData((prev: any) => ({ ...prev, email: val })),
    required: true,
  };

  const addressField: InputFieldProps = {
    fieldName: "Address(optional)",
    type: "string",
    value: formData.address,
    placeholder: "Enter address",
    nameId: "address",
    onChange: (val) => setFormData((prev: any) => ({ ...prev, address: val })),
    required: true,
  };

  //Select Box Fields
  const professionField: SelectBoxProps = {
    label: "Profession*",
    value: formData.profession,
    placeholderText: "Select Profession",
    setValue: (val) =>
      setFormData((prev: any) => ({ ...prev, profession: val })),
    required: true,
    values: getProfessions(),
  };

  const countryField: SelectBoxProps = {
    label: "Country*",
    value: formData.country,
    placeholderText: "Select Country",
    setValue: (val) => setFormData((prev: any) => ({ ...prev, country: val })),
    required: true,
    values: getCountry(),
  };

  const stateField: SelectBoxProps = {
    label: "State*",
    value: formData.state,
    placeholderText: "Select State",
    setValue: (val) => setFormData((prev: any) => ({ ...prev, state: val })),
    required: true,
    values: getState(),
  };

  const cityField: SelectBoxProps = {
    label: "City*",
    value: formData.city,
    placeholderText: "Select City",
    setValue: (val) => setFormData((prev: any) => ({ ...prev, city: val })),
    required: true,
    values: getCity(),
  };

  const townField: SelectBoxProps = {
    label: "Town*",
    value: formData.town,
    placeholderText: "Select Town",
    setValue: (val) => setFormData((prev: any) => ({ ...prev, town: val })),
    required: true,
    values: getTown(),
  };

  //images Field
  const [file, setFile] = useState<File | null>(null);

  //Submisson Process
  const [openAlmostDoneModal, setOpenAlmostDoneModal] =
    useState<Boolean>(false);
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
        if (!isAuth) {
          setOpenAlmostDoneModal(true);
        }
      }, 1000);
    }
  };

  return (
    <section className="max-w-[800px] w-full mx-auto my-[40px] md:my-[100px] ">
      <h2 className="text-h2">Add Artisan</h2>

      <form
        action=""
        className="mt-[24px] mt-[50px] flex flex-col gap-[24px] md:gap-[50px]"
        onSubmit={handleSubmit}
      >
        <div className="flex gap-[30px]">
          <InputField {...firstnameField} />
          <InputField {...lastnameField} />
        </div>
        <InputField {...phoneField} />
        <InputField {...alternativePhoneField} />
        <InputField {...emailField} />
        <SelectBox {...professionField} />
        <SelectBox {...countryField} />
        <fieldset className="flex flex-col md:flex-row gap-[24px]">
          <SelectBox {...stateField} />
          <SelectBox {...cityField} />
          <SelectBox {...townField} />
        </fieldset>
        <InputField {...addressField} />
        <AddImage file={file} setFile={setFile} />

        <div className="text-subtext-color text-b3">
          <input
            type="checkbox"
            className="rounded-[4px]"
            onChange={(e) =>
              setFormData((prev: any) => ({
                ...prev,
                isMine: e.target.checked,
              }))
            }
          />{" "}
          this artisan profile belongs to me
        </div>
        <button
          type="submit"
          className="rounded-[1000px]  bg-primary text-white py-[20.5px] text-btn"
          disabled={loading}
        >
          {loading
            ? "Createing Artisan Profile..."
            : "Create An Artisan Profile"}
        </button>
      </form>

      {openAlmostDoneModal && (
        <>
          <div className=" max-md:hidden">
            <ModalDesktop_
              Content={AlmostDone}
              onClose={() => setOpenAlmostDoneModal(false)}
            />
          </div>
          <div className="md:hidden">
            <ModalMobile_
              Content={AlmostDone}
              onClose={() => setOpenAlmostDoneModal}
            />
          </div>
        </>
      )}
    </section>
  );
};

export default AddArtisan;
