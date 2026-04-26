import React, { useState, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Otp() {
  const navigate = useNavigate();
  const [otp, setOtp] = useState(new Array(4).fill("")); // 4 digit OTP
  const [isSubmitting, setIsSubmitting] = useState(false);
  const inputRefs = useRef([]);

  // Handle Input Change
  const handleChange = (element, index) => {
    if (isNaN(element.value)) return false;

    const newOtp = [...otp];
    newOtp[index] = element.value;
    setOtp(newOtp);

    // Auto focus next input
    if (element.value !== "" && index < 3) {
      inputRefs.current[index + 1].focus();
    }
  };

  // Handle Backspace
  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && otp[index] === "" && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    const otpCode = otp.join("");
    
    setTimeout(() => {
      setIsSubmitting(false);
      if (otpCode.length === 4) {
        alert(`OTP Verified: ${otpCode} 🚀`);
        navigate("/dashboard"); // Verification ke baad dashboard ya home par bhej dein
      } else {
        alert("Please enter a valid 4-digit OTP");
      }
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 flex items-center justify-center px-4 font-sans relative overflow-hidden">
      {/* Background Neon Glows */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-indigo-500/10 rounded-full blur-[120px]"></div>
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-purple-500/10 rounded-full blur-[120px]"></div>

      <div className="relative w-full max-w-md bg-gray-800/40 backdrop-blur-xl border border-gray-700/50 p-10 rounded-3xl shadow-2xl text-center">
        {/* Icon */}
        <div className="w-20 h-20 bg-indigo-600/20 rounded-full flex items-center justify-center mx-auto mb-6 border border-indigo-500/30">
          <span className="text-3xl">📧</span>
        </div>

        <h1 className="text-3xl font-bold text-white tracking-tight mb-2">Verify OTP</h1>
        <p className="text-gray-400 text-sm mb-8">
          We've sent a code to your email. <br />
          Enter it below to continue.
        </p>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* OTP Inputs Grid */}
          <div className="flex justify-center gap-4">
            {otp.map((data, index) => (
              <input
                key={index}
                type="text"
                maxLength="1"
                ref={(el) => (inputRefs.current[index] = el)}
                value={data}
                onChange={(e) => handleChange(e.target, index)}
                onKeyDown={(e) => handleKeyDown(e, index)}
                className="w-14 h-16 bg-gray-900/60 border-2 border-gray-700 rounded-2xl text-center text-2xl font-bold text-white outline-none transition-all focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
              />
            ))}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-bold py-4 rounded-2xl transition-all transform hover:scale-[1.01] active:scale-[0.98] shadow-xl shadow-indigo-500/20 disabled:opacity-50"
          >
            {isSubmitting ? "Verifying..." : "Verify & Proceed"}
          </button>
        </form>

        <div className="mt-8 space-y-4">
          <p className="text-gray-500 text-xs font-medium">
            Didn't receive the code?{" "}
            <button className="text-indigo-400 hover:text-indigo-300 font-bold transition-colors">
              Resend Code
            </button>
          </p>
          
          <Link 
            to="/signup" 
            className="inline-block text-gray-400 hover:text-white text-xs font-semibold underline underline-offset-4 decoration-gray-600 transition-all"
          >
            Back to Signup
          </Link>
        </div>
      </div>
    </div>
  );
}