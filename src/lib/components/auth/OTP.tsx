import React, { useState, useRef, useMemo } from "react";
import type { ChangeEvent, KeyboardEvent } from "react";
import { Loader2, CheckCircle, XCircle } from "lucide-react";
import { useAuthStore } from "../../hooks/useAuth";
import { useNavigate } from "react-router-dom";

// --- Constants ---
const OTP_LENGTH = 6;
const EMAIL_MOCK = sessionStorage.getItem("otpEmail") || "rufussy@gmail.com";

// --- Utility Hooks ---

/**
 * Custom hook to focus the next input element.
 */
const useOtpInputFocus = () => {
  // Create an array of refs for the 6 input fields
  const inputRefs = useRef<(HTMLInputElement | null)[]>(
    new Array(OTP_LENGTH).fill(null)
  );

  const focusInput = (index: number) => {
    if (index >= 0 && index < OTP_LENGTH) {
      // Use requestAnimationFrame to ensure focus happens after rendering/state update
      requestAnimationFrame(() => {
        inputRefs.current[index]?.focus();
      });
    }
  };

  const getRef = (index: number) => (el: HTMLInputElement | null) => {
    inputRefs.current[index] = el;
  };

  return { getRef, focusInput, inputRefs };
};

// --- OTP Input Component ---

const OTP = ({ navigateToOnSuccess }: { navigateToOnSuccess: string }) => {
  const navigate = useNavigate();
  // State for the 6 digits (array of 6 empty strings initially)
  const [otp, setOtp] = useState<string[]>(new Array(OTP_LENGTH).fill(""));
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "failure">("idle");
  const checkOTP = useAuthStore((state) => state.otpCheck);

  const { getRef, focusInput } = useOtpInputFocus();

  // Combine the array into a single string for validation/submission
  const fullOtp = useMemo(() => otp.join(""), [otp]);
  const isComplete = fullOtp.length === OTP_LENGTH;

  // --- Event Handlers ---

  const handleChange = (e: ChangeEvent<HTMLInputElement>, index: number) => {
    const value = e.target.value;

    // 1. Handle pasting a full OTP string
    if (value.length > 1) {
      handlePaste(value);
      return;
    }

    // 2. Handle single digit input
    if (value.match(/^[0-9]$/)) {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);

      // Shift focus to the next input if possible
      if (index < OTP_LENGTH - 1) {
        focusInput(index + 1);
      }
    } else if (value === "") {
      // Clearing the current input is handled by Backspace/Delete key down,
      // but we still allow it here for general input clearing.
      const newOtp = [...otp];
      newOtp[index] = "";
      setOtp(newOtp);
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>, index: number) => {
    // Handle Backspace/Delete: clear current and move focus backward
    if (e.key === "Backspace" || e.key === "Delete") {
      e.preventDefault(); // Prevent default browser behavior

      const newOtp = [...otp];

      if (otp[index] !== "") {
        // If the current field has content, just clear it and stay focused
        newOtp[index] = "";
        setOtp(newOtp);
      } else if (index > 0) {
        // If current field is empty, move back and clear the previous one
        newOtp[index - 1] = "";
        setOtp(newOtp);
        focusInput(index - 1);
      }
    }

    // Prevent non-digit keys from being entered unless it's a control key
    if (!e.key.match(/^[0-9]$/) && e.key.length === 1) {
      // Allow ctrl+v, cmd+v etc. for pasting, which is handled by change
      if (!(e.ctrlKey || e.metaKey)) {
        e.preventDefault();
      }
    }
  };

  const handlePaste = (pastedValue: string) => {
    // Only take the first 6 digits
    const cleanedPaste = pastedValue.slice(0, OTP_LENGTH).split("");
    if (cleanedPaste.every((char) => char.match(/^[0-9]$/))) {
      // Pad with empty strings if the paste is shorter than 6
      const paddedOtp = cleanedPaste.concat(
        new Array(OTP_LENGTH - cleanedPaste.length).fill("")
      );
      setOtp(paddedOtp);

      // Focus the input immediately following the pasted digits, or the last input
      const nextFocusIndex = Math.min(cleanedPaste.length, OTP_LENGTH - 1);
      focusInput(nextFocusIndex);
    }
  };

  // --- API Simulation ---

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isComplete || loading) return;

    setLoading(true);
    setStatus("idle");

    const res = await checkOTP(EMAIL_MOCK);
    console.log("This is otp res data -- ", res);

    if (res) {
      if (res.status) {
        setStatus("success");
        setTimeout(() => navigate(navigateToOnSuccess), 200);
      } else {
        setStatus("failure");
      }
      sessionStorage.setItem("otpEmail", "");
      setLoading(false);
    }
  };

  const handleResend = () => {
    // Reset state and clear OTP
    setOtp(new Array(OTP_LENGTH).fill(""));
    setStatus("idle");
    setLoading(false);
    focusInput(0);
    console.log("Resending OTP...");
  };

  // --- Rendering Helpers ---

  const getBorderColor = useMemo(() => {
    if (status === "success") return "border-primary ring-primary";
    if (status === "failure") return "border-red-700 ring-red-700";
    return "border-border-color focus:border-teal-500 focus:ring-teal-200"; // Changed focus color to match button
  }, [status]);

  const getButtonColor = useMemo(() => {
    if (status === "success") return "bg-green-600 hover:bg-green-700";
    if (status === "failure") return "bg-red-700 hover:bg-red-700";
    return "bg-primary hover:bg-teal-700";
  }, [status]);

  return (
    <div className="max-w-md mx-auto p-8 bg-white rounded-2xl">
      <h2 className="text-h2 mb-[14px]">Confirm OTP</h2>

      <p className="text-sub2 text-subtext-color mb-[50px]">
        Enter the OTP we sent to{" "}
        <span className=" text-[#080808] ">{EMAIL_MOCK}</span>
      </p>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* OTP Input Fields */}
        <div className="flex justify-between gap-2">
          {otp.map((digit, index) => (
            <input
              key={index}
              ref={getRef(index)}
              type="text"
              // Only accept numeric input on mobile
              inputMode="numeric"
              // Pattern is generally better handled by JS/TS, but good for accessibility
              pattern="[0-9]"
              maxLength={1}
              value={digit}
              onChange={(e) => handleChange(e, index)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              autoFocus={index === 0}
              disabled={loading}
              className={`w-[40px] h-[40px] md:w-[80px] md:h-[80px] text-center text-2xl rounded-[8px] md:rounded-[24px]
                          border-1 transition-all duration-200 
                          focus:outline-none focus:ring-1 ${getBorderColor}
                          ${loading ? "opacity-70 cursor-not-allowed" : ""}`}
            />
          ))}
        </div>

        {/* Status Message */}
        {status !== "idle" && (
          <div
            className={`p-3 rounded-lg flex items-center space-x-2 text-sm ${
              status === "success"
                ? "bg-green-100 text-green-700"
                : "bg-red-100 text-red-700"
            }`}
          >
            {status === "success" ? (
              <CheckCircle size={20} />
            ) : (
              <XCircle size={20} />
            )}
            <p className="font-medium">
              {status === "success"
                ? "Verification successful!"
                : "Invalid code. Please check your inbox and try again."}
            </p>
          </div>
        )}

        {/* Submit Button */}
        {/*
        <SubmitButton submissionLoading={loading} initialText="Confirm OTP" isSubmittingText="Verifying" />
        */}
        <button
          type="submit"
          disabled={!isComplete || loading}
          className={`w-full text-white font-semibold py-[14px] md:py-[19px] rounded-[100px]  shadow-lg transition-all duration-300 
                      flex items-center justify-center space-x-2 
                      ${getButtonColor} 
                      ${
                        !isComplete || loading
                          ? "opacity-50 cursor-not-allowed"
                          : "active:scale-[0.99]"
                      }
          `}
        >
          {loading && <Loader2 className="animate-spin h-5 w-5" />}
          {!loading ? "Confirm OTP" : "Verifying..."}
        </button>
      </form>

      {/* Resend Link */}
      <div className="text-center mt-[24px] text-sub text-subtext-color">
        Didn't get a code?{" "}
        <button
          onClick={handleResend}
          disabled={loading}
          className="text-primary font-medium hover:text-teal-800 transition duration-150 disabled:opacity-50"
        >
          Resend
        </button>
      </div>
    </div>
  );
};

export default OTP;
