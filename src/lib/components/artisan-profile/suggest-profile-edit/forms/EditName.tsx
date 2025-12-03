import InputField from "../../../common/InputField";
import type { InputFieldProps } from "../../../common/InputField";
import { useState, type FormEvent } from "react";
import SubmitButton from "../../../common/SubmitButton";

const EditName = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const [formData, setFormData] = useState({
    firstname: "",
    lastname: "",
  });
  const firstNameField: InputFieldProps = {
    fieldName: "First Name",
    type: "string",
    value: formData.firstname,
    placeholder: "Enter first name",
    nameId: "fn",
    onChange: (val) =>
      setFormData((prev: any) => ({ ...prev, firstname: val })),
    required: true,
  };

  const lastNameField: InputFieldProps = {
    fieldName: "Last Name",
    type: "string",
    value: formData.lastname,
    placeholder: "Enter last name",
    nameId: "ln",
    onChange: (val) => setFormData((prev: any) => ({ ...prev, lastname: val })),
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
        setFormData({ firstname: "", lastname: "" });
      }, 500);
    }
  };

  return (
    <form action="" onSubmit={handleSubmit}>
      <InputField {...firstNameField} />
      <InputField {...lastNameField} />
      <SubmitButton submissionLoading={loading} />
    </form>
  );
};

export default EditName;
