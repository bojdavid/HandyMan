import OTP from "../../lib/components/auth/OTP";

const OTPPage = () => {
  return (
    <section className="min-h-screen flex justify-center items-center">
      <OTP navigateToOnSuccess="/" />
    </section>
  );
};

export default OTPPage;
