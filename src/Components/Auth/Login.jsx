import React, { useState } from "react";

export default function Login() {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Login Data 👉", form);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 px-4">

      <div className="bg-white rounded-2xl shadow-lg w-full max-w-md p-6">
        
        {/* Heading */}
        <h2 className="text-2xl font-bold text-center mb-6">
          Login
        </h2>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">

          {/* Email */}
          <div>
            <label className="block text-sm font-medium mb-1">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Enter your email"
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400"
              required
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium mb-1">
              Password
            </label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Enter your password"
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400"
              required
            />
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full bg-amber-400 text-black py-2 rounded-lg font-semibold hover:bg-amber-500 transition"
          >
            Login
          </button>
        </form>

        {/* Extra Links */}
        <p className="text-center text-sm mt-4">
          Don't have an account?{" "}
          <span className="text-amber-500 cursor-pointer">
            Sign up
          </span>
        </p>

      </div>
    </div>
  );
}