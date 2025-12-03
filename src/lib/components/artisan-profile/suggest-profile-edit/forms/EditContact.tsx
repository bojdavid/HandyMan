import InputField from "../../../common/InputField";
import type { InputFieldProps } from "../../../common/InputField";
import { useState, type FormEvent } from "react";
import SubmitButton from "../../../common/SubmitButton";

const EditContact = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const [formData, setFormData] = useState({
    phone: "",
    alternativePhone: "",
  });
  const phoneField: InputFieldProps = {
    fieldName: "Phone number* (Whatsapp number preferred)",
    type: "number",
    value: formData.phone,
    placeholder: "Enter phone number",
    nameId: "phone",
    onChange: (val) => setFormData((prev: any) => ({ ...prev, phone: val })),
    required: true,
  };

  const aPhoneField: InputFieldProps = {
    fieldName: "Alternative phone number (optional)",
    type: "number",
    value: formData.alternativePhone,
    placeholder: "Enter last name",
    nameId: "aPhone",
    onChange: (val) =>
      setFormData((prev: any) => ({ ...prev, alternativePhone: val })),
    required: true,
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      console.log("Editing name");
    } catch (err) {
      //setError("Login failed. Check your credentials.");
      console.error("Error editing name");
    } finally {
      setTimeout(() => {
        setLoading(false);
        setFormData({ phone: "", alternativePhone: "" });
      }, 500);
    }
  };

  return (
    <form action="" onSubmit={handleSubmit}>
      <InputField {...phoneField} />
      <InputField {...aPhoneField} />
      <SubmitButton submissionLoading={loading} />
    </form>
  );
};

export default EditContact;
