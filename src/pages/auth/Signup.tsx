import { type FormEvent, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuthStore } from "../../lib/hooks/useAuth";
import { useEffect } from "react";
import InputField from "../../lib/components/common/InputField";
import type { InputFieldProps } from "../../lib/components/common/InputField";
import google from "../../assets/google.png";
import Nav from "../../lib/components/Nav";

const Signup = () => {
  const signUp = useAuthStore((state) => state.signUp);
  const isAuth = useAuthStore((state) => state.isAuth);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [formData, setFormData] = useState<any>({
    email: "",
    firstname: "",
    lastname: "",
    phone: "",
    password: "",
    confirmPass: "",
  });

  const emailField: InputFieldProps = {
    fieldName: "Email",
    type: "email",
    value: formData.email,
    placeholder: "Enter email address",
    nameId: "email",
    onChange: (val) => setFormData((prev: any) => ({ ...prev, email: val })),
    required: true,
  };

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
    placeholder: "Doe",
    nameId: "lastname",
    onChange: (val) => setFormData((prev: any) => ({ ...prev, lastname: val })),
    required: true,
  };

  const phoneField: InputFieldProps = {
    fieldName: "Phone",
    type: "number",
    value: formData.phone,
    placeholder: "+1 234 567 890",
    nameId: "phone",
    onChange: (val) => setFormData((prev: any) => ({ ...prev, phone: val })),
    required: true,
  };

  const passwordField: InputFieldProps = {
    fieldName: "Password",
    type: "password",
    value: formData.password,
    placeholder: "",
    nameId: "password",
    onChange: (val) => setFormData((prev: any) => ({ ...prev, password: val })),
    required: true,
  };

  const confirmPassField: InputFieldProps = {
    fieldName: "Confirm password",
    type: "password",
    value: formData.confirmPass,
    placeholder: "",
    nameId: "confirmPass",
    onChange: (val) =>
      setFormData((prev: any) => ({ ...prev, confirmPass: val })),
    required: true,
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      await signUp(formData);
      sessionStorage.setItem("otpEmail", formData.email);
      navigate("/otp");
    } catch (err) {
      setError("Login failed. Check your credentials.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  //const [loading, setLoading] = useState(false);
  //const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // If already logged in, go away from login page
    if (isAuth) {
      navigate("/");
    }
  });
  return (
    <section className=" mb-[179px]">
      <Nav />
      <div className="px-[24px] max-w-[800px] mx-auto">
        <h2 className="text-h2 mb-[24px] md:mb-[50px] mt-[40px] md:mt-[90px]">
          Create Account
        </h2>
        {error && (
          <p className="text-sm text-red-600 bg-red-50 border border-red-100 rounded p-2">
            {error}
          </p>
        )}
        <form
          action=""
          onSubmit={handleSubmit}
          className="w-full  flex flex-col gap-[24px] md:gap-[50px]"
        >
          <div className="flex gap-5">
            <InputField {...firstnameField} />
            <InputField {...lastnameField} />
          </div>
          <InputField {...emailField} />
          <InputField {...phoneField} />
          <InputField {...passwordField} />
          <InputField {...confirmPassField} />

          <button
            type="submit"
            disabled={loading}
            className="text-btn mt-[26px] md:mt-[50px] rounded-[100px] bg-primary py-[15px] md:py-[20.5px] text-white"
          >
            {loading ? "Creating Account..." : "Create Account"}
          </button>
        </form>
        <p className="text-sub text-center mt-[14px] md:mt-[24px]">
          {" "}
          Already have an accounnt?{" "}
          <Link to={"/login"} className="text-primary">
            Sign In
          </Link>
        </p>

        <div>
          <div></div>
          OR
          <div></div>
        </div>
        <button className="rounded-[100px] text-btn py-[15px] md:py-[20.5px] text-primary border-1 border-primary flex w-full justify-center gap-[14px]">
          {" "}
          <img
            src={google}
            alt=""
            className="h-[20px] md:h-[23px] w-auto"
          />{" "}
          Sign up with google
        </button>
      </div>
    </section>
  );
};

export default Signup;
