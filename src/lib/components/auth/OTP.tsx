import React, { useState, useRef, useMemo } from "react";
import type { FC, ChangeEvent, KeyboardEvent } from "react";
import { Loader2, CheckCircle, XCircle } from "lucide-react";
import SubmitButton from "../common/SubmitButton";

// --- Constants ---
const OTP_LENGTH = 6;
const EMAIL_MOCK = "rufussy@gmail.com";
// Changed mock success code to "000000"
const MOCK_SUCCESS_OTP = "000000";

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

const OTP: FC = () => {
  // State for the 6 digits (array of 6 empty strings initially)
  const [otp, setOtp] = useState<string[]>(new Array(OTP_LENGTH).fill(""));
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "failure">("idle");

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isComplete || loading) return;

    setLoading(true);
    setStatus("idle");

    // Simulate API call to check OTP
    setTimeout(() => {
      setLoading(false);

      // Mock validation: success if OTP is MOCK_SUCCESS_OTP, failure otherwise
      if (fullOtp === MOCK_SUCCESS_OTP) {
        setStatus("success");
        console.log("OTP verified successfully!");
      } else {
        setStatus("failure");
        // LOGGING THE FAILED OTP for debugging purposes
        console.error(
          `Invalid OTP. Entered: ${fullOtp}. Expected: ${MOCK_SUCCESS_OTP}. Please try again.`
        );
      }
    }, 1500);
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
    if (status === "success") return "border-green-500 ring-green-200";
    if (status === "failure") return "border-red-500 ring-red-200";
    return "border-gray-200 focus:border-teal-500 focus:ring-teal-200"; // Changed focus color to match button
  }, [status]);

  const getButtonColor = useMemo(() => {
    if (status === "success") return "bg-green-600 hover:bg-green-700";
    if (status === "failure") return "bg-red-600 hover:bg-red-700";
    return "bg-teal-600 hover:bg-teal-700";
  }, [status]);

  return (
    <div className="max-w-md mx-auto p-8 bg-white rounded-2xl shadow-xl">
      <h2 className="text-3xl font-bold text-gray-900 mb-4">Confirm OTP</h2>

      <p className="text-gray-500 mb-8">
        Enter the OTP we sent to{" "}
        <span className="font-semibold text-teal-600">{EMAIL_MOCK}</span>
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
              className={`w-12 h-14 md:w-14 md:h-16 text-center text-2xl font-semibold rounded-xl 
                          border-2 transition-all duration-200 shadow-inner
                          focus:outline-none focus:ring-4 ${getBorderColor}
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
          className={`w-full text-white font-semibold py-4 rounded-xl shadow-lg transition-all duration-300 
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
      <div className="text-center mt-6 text-sm text-gray-500">
        Didn't get a code?{" "}
        <button
          onClick={handleResend}
          disabled={loading}
          className="text-teal-600 font-medium hover:text-teal-800 transition duration-150 disabled:opacity-50"
        >
          Resend
        </button>
      </div>
    </div>
  );
};

export default OTP;
