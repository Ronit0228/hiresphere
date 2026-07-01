import { useRef, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const OtpPage = () => {
  const [otp, setOtp] = useState(Array(6).fill(""));
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [timer, setTimer] = useState(300);
  const { registerEmail } = useAuthStore();
  const canResend = timer === 0;

  const inputRefs = useRef([]);
  const navigate = useNavigate();

  const minutes = Math.floor(timer / 60);
  const seconds = timer % 60;

  // countdown timer
  useEffect(() => {
    if (timer === 0) return;

    const interval = setInterval(() => setTimer((currentTimer) => currentTimer - 1), 1000);

    return () => clearInterval(interval);
  }, [timer]);

  const handleChange = (index, value) => {
    // allow only single digit
    if (!/^\d*$/.test(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value.slice(-1); // take last char in case of paste on single input
    setOtp(newOtp);
    setError("");

    // auto focus next
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === "Backspace") {
      if (otp[index]) {
        // clear current
        const newOtp = [...otp];
        newOtp[index] = "";
        setOtp(newOtp);
      } else if (index > 0) {
        // move to previous
        inputRefs.current[index - 1]?.focus();
      }
    }
    if (e.key === "ArrowLeft" && index > 0) inputRefs.current[index - 1]?.focus();
    if (e.key === "ArrowRight" && index < 5) inputRefs.current[index + 1]?.focus();
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
    if (!pasted) return;
    const newOtp = Array(6).fill("");
    pasted.split("").forEach((char, i) => (newOtp[i] = char));
    setOtp(newOtp);
    setError("");
    // focus last filled or last box
    const focusIndex = Math.min(pasted.length, 5);
    inputRefs.current[focusIndex]?.focus();
  };

  const handleResend = async () => {
    setOtp(Array(6).fill(""));
    setError("");

    setTimer(300);

    inputRefs.current[0]?.focus();

    // call your resend API here
    await api.post("/api/auth/resend-otp", {
      email: registerEmail,
    });
    console.log("OTP resent");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const otpValue = otp.join("");

    if (otpValue.length < 6) {
      setError("Please enter all 6 digits");
      return;
    }

    setIsSubmitting(true);
    try {
      // Replace with your API call
      await api.post("/api/auth/verify-otp", {
        email: registerEmail,
        otp: otpValue
      });
      
      console.log("Submitted OTP:", otpValue);
      await new Promise((r) => setTimeout(r, 1500)); // simulate API
      navigate("/login");
    } catch (err) {
      setError("Invalid OTP. Please try again.");
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const isComplete = otp.every((d) => d !== "");

  return (
    <div className="min-h-screen bg-black/45 flex items-center justify-center px-4 py-8">
      <div className="bg-white rounded-3xl p-6 sm:p-10 w-full max-w-sm sm:max-w-md">

        {/* Icon */}
        <div className="flex justify-center mb-5">
          <div className="w-16 h-16 rounded-2xl bg-blue-50 flex items-center justify-center">
            <HiOutlineMail className="text-blue-600 text-3xl" />
          </div>
        </div>

        <h2 className="text-center text-xl sm:text-2xl font-bold text-gray-900 mb-2">
          Verify your email
        </h2>
        <p className="text-center text-sm text-gray-500 mb-8">
          We sent a 6-digit code to{" "}
          <span className="font-medium text-gray-700">{registerEmail}</span>
        </p>

        <form onSubmit={handleSubmit}>

          {/* OTP Inputs */}
          <div className="flex justify-center gap-2 sm:gap-3 mb-4">
            {otp.map((digit, index) => (
              <input
                key={index}
                ref={(el) => (inputRefs.current[index] = el)}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e) => handleChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                onPaste={handlePaste}
                className={`w-11 h-13 sm:w-13 sm:h-15 text-center text-xl font-bold border-2 rounded-2xl
                  focus:outline-none transition-all duration-200 caret-transparent
                  ${error
                    ? "border-red-400 bg-red-50 text-red-600"
                    : digit
                    ? "border-blue-500 bg-blue-50 text-blue-700"
                    : "border-gray-200 text-gray-800 focus:border-blue-400 focus:bg-blue-50/40"
                  }`}
              />
            ))}
          </div>

          {/* Error */}
          {error && (
            <p className="text-center text-red-500 text-xs mb-4">{error}</p>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={isSubmitting || !isComplete}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-3 sm:py-4 rounded-full transition text-sm sm:text-base mt-2"
          >
            {isSubmitting ? "Verifying..." : "Verify & Continue"}
          </button>
        </form>

        <div className="w-full mt-4 text-[0.8rem] text-gray-400 bg-transparent border-none text-center">
          Otp is valid for 5 min
        </div>

        {/* Resend */}
        <div className="text-center mt-5">
          {canResend ? (
            <button
              type="button"
              onClick={handleResend}
              className="text-blue-600 text-sm hover:underline bg-transparent border-none cursor-pointer"
            >
              Resend code
            </button>
          ) : (
            <p className="text-sm text-gray-400">
              Resend code in{" "}
              <span className="font-medium text-gray-600">
                {String(minutes).padStart(2, "0")}:
                {String(seconds).padStart(2, "0")}
              </span>
            </p>
          )}
        </div>

        {/* Back */}
        <button
          type="button"
          onClick={() => navigate("/signup")}
          className="w-full mt-4 text-sm text-gray-500 hover:text-gray-700 bg-transparent border-none cursor-pointer text-center"
        >
          ← Back to Signup
        </button>
      </div>
    </div>
  );
};

// need this for the icon used inside
import { HiOutlineMail } from "react-icons/hi";
import api from "../api/api";
import useAuthStore from "../store/authStore";

export default OtpPage;