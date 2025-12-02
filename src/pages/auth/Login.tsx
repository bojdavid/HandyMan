import { type FormEvent, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuthStore } from "../../lib/hooks/useAuth";
import { useEffect } from "react";
import InputField from "../../lib/components/common/InputField";
import type { InputFieldProps } from "../../lib/components/common/InputField";
import google from "../../assets/google.png"
import Nav from "../../lib/components/Nav";

export default function LoginPage() {
  const login = useAuthStore((state) => state.login);
  const isAuth = useAuthStore((state) => state.isAuth);
  const navigate = useNavigate();
  const [formData, setFormData] = useState<any>({
    email:"", password:""
  })

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() =>{
      // If already logged in, go away from login page
      if (isAuth) {
        navigate("/");
      }
  })

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      await login(formData);
      navigate("/");
    } catch (err) {
      setError("Login failed. Check your credentials.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };
  
    const emailField: InputFieldProps = {
      fieldName: 'Email address',
      type: 'email',
      value: formData.email,
      placeholder: 'Enter email address',
      nameId: 'email',
      onChange: (val) => setFormData((prev:any) => ({ ...prev, email: val })),
      required: true
    };

    const passwordField: InputFieldProps = {
      fieldName: 'Password',
      type: 'password',
      value: formData.password,
      placeholder: 'Enter password',
      nameId: 'password',
      onChange:(val) => setFormData((prev:any) => ({ ...prev, password: val })),
      required: true
    };

  return (
    <section className=" mb-[170px]">
      <Nav />
      <div className="px-[24px] max-w-[800px] mx-auto">
         <h2 className="text-h2 mb-[24px] md:mb-[50px] mt-[40px] md:mt-[90px]">
          Sign in
        </h2>

        {error && (
          <p className="text-sm text-red-600 bg-red-50 border border-red-100 rounded p-2">
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit} className="w-full  flex flex-col gap-[24px] md:gap-[50px]">
           <InputField 
          {...emailField}
          />
           <InputField 
          {...passwordField}
          />

            <button type="submit" 
                  disabled={loading} 
                  className="text-btn mt-[26px] md:mt-[50px] rounded-[100px] bg-primary py-[15px] md:py-[20.5px] text-white"> 
                  {loading ? "Signing in..." : "Sign in"}
            </button>

              <p className="text-sub text-center mt-[14px] md:mt-[24px]"> Don't have an accounnt? <Link to={"/sign-up"} className="text-primary">Create Account</Link></p>

      <div>
        <div></div>
        OR
        <div></div>
      </div>
      <button className="rounded-[100px] text-btn py-[15px] md:py-[20.5px] text-primary border-1 border-primary flex w-full justify-center gap-[14px]"> <img src={google} alt="" className="h-[20px] md:h-[23px] w-auto"/> Sign up with google</button>

        </form>
      </div>
    </section>
  );
}
