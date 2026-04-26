import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

export default function Signup() {
  const navigate = useNavigate();

  const LocalUrl = "http://localhost:8080/"; // 🔥 backend URL

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    gender: "",
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // ✅ handle change
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // ✅ validation
  const validateField = (name, value) => {
    switch (name) {
      case "name":
        if (!value.trim()) return "Name is required";
        return "";
      case "email":
        if (!value) return "Email is required";
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) return "Invalid email";
        return "";
      case "password":
        if (!value) return "Password required";
        if (value.length < 6) return "Min 6 chars";
        return "";
      case "confirmPassword":
        if (value !== formData.password) return "Password mismatch";
        return "";
      case "gender":
        if (!value) return "Select gender";
        return "";
      default:
        return "";
    }
  };

  // ✅ submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const newErrors = {};
      Object.keys(formData).forEach((key) => {
        const err = validateField(key, formData[key]);
        if (err) newErrors[key] = err;
      });

      if (Object.keys(newErrors).length > 0) {
        setErrors(newErrors);
        setIsSubmitting(false);
        return;
      }

      // 🔥 API CALL
      const res = await axios.post(
        `${LocalUrl}create_user`,
        formData
      );

      console.log("API RESPONSE:", res.data);

      alert("Registration Successful ✅");

      // OTP page redirect
      navigate(`/otp/user_otp_verification/${res.data.userDb._id}`);

    } catch (error) {
      console.log(error.response?.data || error.message);
      alert(error.response?.data?.msg || "Something went wrong ❌");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-gray-800 p-8 rounded-2xl shadow-xl text-white">
        
        <h1 className="text-2xl font-bold text-center mb-6">
          Create Account
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">

          {/* Name */}
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            onChange={handleChange}
            className="w-full p-3 rounded bg-gray-900 border border-gray-700"
          />
          {errors.name && <p className="text-red-400 text-xs">{errors.name}</p>}

          {/* Email */}
          <input
            type="email"
            name="email"
            placeholder="Email"
            onChange={handleChange}
            className="w-full p-3 rounded bg-gray-900 border border-gray-700"
          />
          {errors.email && <p className="text-red-400 text-xs">{errors.email}</p>}

          {/* Gender */}
          <div className="flex gap-4">
            <label>
              <input type="radio" name="gender" value="male" onChange={handleChange}/> Male
            </label>
            <label>
              <input type="radio" name="gender" value="female" onChange={handleChange}/> Female
            </label>
            <label>
              <input type="radio" name="gender" value="other" onChange={handleChange}/> Other
            </label>
          </div>
          {errors.gender && <p className="text-red-400 text-xs">{errors.gender}</p>}

          {/* Password */}
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Password"
              onChange={handleChange}
              className="w-full p-3 pr-10 rounded bg-gray-900 border border-gray-700"
            />
            <span
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-3 cursor-pointer"
            >
              {showPassword ? "🙈" : "👁️"}
            </span>
          </div>
          {errors.password && <p className="text-red-400 text-xs">{errors.password}</p>}

          {/* Confirm Password */}
          <div className="relative">
            <input
              type={showConfirmPassword ? "text" : "password"}
              name="confirmPassword"
              placeholder="Confirm Password"
              onChange={handleChange}
              className="w-full p-3 pr-10 rounded bg-gray-900 border border-gray-700"
            />
            <span
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute right-3 top-3 cursor-pointer"
            >
              {showConfirmPassword ? "🙈" : "👁️"}
            </span>
          </div>
          {errors.confirmPassword && (
            <p className="text-red-400 text-xs">{errors.confirmPassword}</p>
          )}

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-indigo-600 py-3 rounded hover:bg-indigo-700"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Creating..." : "Sign Up"}
          </button>

        </form>

        <p className="text-center text-sm mt-4">
          Already have account?{" "}
          <Link to="/login" className="text-indigo-400">
            Login
          </Link>
        </p>

      </div>
    </div>
  );
}