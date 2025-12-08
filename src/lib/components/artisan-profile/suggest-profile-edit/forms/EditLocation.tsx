import { useState, type FormEvent } from "react";
import SubmitButton from "../../../common/SubmitButton";
import SelectBox, { type SelectBoxProps } from "../../../common/SelectBox";
import InputField, { type InputFieldProps } from "../../../common/InputField";
import { getCity, getCountry, getState, getTown } from "../../../../api/data";

const EditLocation = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const [formData, setFormData] = useState({
    country: "",
    state: "",
    city: "",
    town: "",
    address: "",
  });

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

  const addressField: InputFieldProps = {
    fieldName: "Address(optional)",
    type: "string",
    value: formData.address,
    placeholder: "Enter address",
    nameId: "address",
    onChange: (val) => setFormData((prev: any) => ({ ...prev, address: val })),
    required: true,
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      console.log("Location Data - ", location);
    } catch (err) {
      //setError("Login failed. Check your credentials.");
      console.error("Error editing name");
    } finally {
      setTimeout(() => {
        setLoading(false);
        setFormData({
          city: "",
          town: "",
          country: "",
          state: "",
          address: "",
        });
      }, 500);
    }
  };
  return (
    <form
      action=""
      onSubmit={handleSubmit}
      className="flex flex-col gap-[24px]"
    >
      <SelectBox {...countryField} />
      <fieldset className="flex flex-col md:flex-row gap-[24px]">
        <SelectBox {...stateField} />
        <SelectBox {...cityField} />
        <SelectBox {...townField} />
      </fieldset>
      <InputField {...addressField} />
      <SubmitButton submissionLoading={loading} />
    </form>
  );
};

export default EditLocation;
