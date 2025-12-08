import { useState, type FormEvent } from "react";
import SubmitButton from "../../../common/SubmitButton";
import SelectBox, { type SelectBoxProps } from "../../../common/SelectBox";
import { getProfessions } from "../../../../api/data";

const EditProfession = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const [profession, setProfession] = useState("");

  const professionField: SelectBoxProps = {
    label: "Profession*",
    value: profession,
    placeholderText: "Select Profession",
    setValue: (val) => setProfession(val),
    required: true,
    values: getProfessions(),
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    if (profession == "") {
      setLoading(false);
      return;
    }

    try {
      console.log("Profession is", profession);
    } catch (err) {
      //setError("Login failed. Check your credentials.");
      console.error("Error editing name");
    } finally {
      setTimeout(() => {
        setLoading(false);
        setProfession("");
      }, 500);
    }
  };
  return (
    <form action="" onSubmit={handleSubmit}>
      <SelectBox {...professionField} />
      <SubmitButton submissionLoading={loading} />
    </form>
  );
};

export default EditProfession;
