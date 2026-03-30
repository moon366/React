import React from "react";
import { FaGoogle } from "react-icons/fa";
function LoginForm() {

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-200">
      <div className="bg-white p-8 rounded-2xl shadow-md w-96">

        {/* Email */}
        <label className="text-green-600 font-semibold">Your email</label>
        <input
          type="email"
          placeholder="nithishvaibhav@gmail.com"
          className="w-full mt-2 p-3 border rounded-lg outline-none"
        />

        {/* Password */}
        <label className="text-green-600 font-semibold mt-5 block">
          Password
        </label>
        <div className="relative">
          <input
            type="password"
            placeholder="************"
            className="w-full mt-2 p-3 border rounded-lg outline-none"
          />
          <span className="absolute right-3 top-5 cursor-pointer">👁️</span>
        </div>

        {/* Forgot password */}
        <div className="text-right mt-2 text-gray-400 text-sm">
          Forgot password?
        </div>

        {/* Login button */}
        <button className="w-full bg-green-500 text-white py-3 rounded-lg mt-5 hover:bg-green-600">
          Login
        </button>

        {/* Divider */}
        <div className="flex items-center my-5">
          <hr className="flex-grow border-gray-300" />
          <span className="mx-3 text-gray-400">or</span>
          <hr className="flex-grow border-gray-300" />
        </div>

        {/* Google login */}
        <button className="w-full border py-3 rounded-lg flex items-center justify-center gap-2">
          <img
            src="https://cdn-icons-png.flaticon.com/512/300/300221.png"
            alt="google"
            className="w-5 h-5"
          />
          Sign In
        </button>

        {/* Register */}
        <p className="text-center mt-5 text-gray-500">
          Don’t have an account?
          <span className="text-green-600 ml-1 cursor-pointer">
            Register new
          </span>
        </p>
         <FaGoogle />   
      </div>
    </div>
  );
}



export default LoginForm;