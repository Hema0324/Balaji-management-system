import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaHardHat,
  FaEye,
  FaEyeSlash,
} from "react-icons/fa";
import { useState } from "react";

const Login = () => {
  const navigate =
    useNavigate();

  const [showPassword,
    setShowPassword] =
    useState(false);

  const [formData,
    setFormData] =
    useState({
      email: "",
      password: "",
    });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });
  };

  const handleLogin = (e) => {
    e.preventDefault();

    // Temporary login
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen bg-[#f8f8f6] flex items-center justify-center p-6">

      <div className="grid lg:grid-cols-2 max-w-6xl w-full bg-white rounded-[40px] overflow-hidden shadow-2xl">

        {/* LEFT SIDE */}
        <motion.div
          initial={{
            opacity: 0,
            x: -50,
          }}
          animate={{
            opacity: 1,
            x: 0,
          }}
          transition={{
            duration: 0.6,
          }}
          className="bg-[#181818] text-white p-12 flex flex-col justify-between relative overflow-hidden"
        >

          <div className="absolute top-0 left-0 w-72 h-72 bg-yellow-500/10 rounded-full blur-[120px]" />

          <div className="relative z-10">

            <div className="w-20 h-20 rounded-3xl bg-yellow-500 flex items-center justify-center text-3xl text-black">
              <FaHardHat />
            </div>

            <h1 className="text-5xl font-bold mt-8 leading-tight">
              Balaji & Co
              <br />
              Management
              System
            </h1>

            <p className="text-gray-400 mt-6 text-lg leading-8">
              Smart business management
              for construction,
              fabrication,
              hollow blocks,
              shuttering and
              bar binding.
            </p>

          </div>

          <div className="relative z-10 grid grid-cols-2 gap-4 mt-10">

            <div className="bg-white/10 backdrop-blur-md rounded-3xl p-5">
              <h3 className="text-yellow-500 font-semibold">
                Attendance
              </h3>
              <p className="text-sm text-gray-400 mt-2">
                Worker & staff tracking
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-3xl p-5">
              <h3 className="text-yellow-500 font-semibold">
                Expenses
              </h3>
              <p className="text-sm text-gray-400 mt-2">
                Track company expenses
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-3xl p-5">
              <h3 className="text-yellow-500 font-semibold">
                Vehicles
              </h3>
              <p className="text-sm text-gray-400 mt-2">
                Eicher & Tata Ace
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-3xl p-5">
              <h3 className="text-yellow-500 font-semibold">
                Reports
              </h3>
              <p className="text-sm text-gray-400 mt-2">
                Daily & monthly reports
              </p>
            </div>

          </div>

        </motion.div>

        {/* RIGHT SIDE */}
        <motion.div
          initial={{
            opacity: 0,
            x: 50,
          }}
          animate={{
            opacity: 1,
            x: 0,
          }}
          transition={{
            duration: 0.6,
          }}
          className="p-10 md:p-16 flex flex-col justify-center"
        >

          <div>

            <p className="uppercase tracking-[4px] text-yellow-500 font-semibold">
              Welcome Back
            </p>

            <h2 className="text-4xl font-bold mt-3 text-[#181818]">
              Login To Continue
            </h2>

            <p className="text-gray-500 mt-3">
              Access your Balaji & Co
              management dashboard.
            </p>

          </div>

          <form
            onSubmit={handleLogin}
            className="mt-10 space-y-6"
          >

            {/* Email */}
            <div>
              <label className="font-medium text-sm block mb-2">
                Email / Mobile
              </label>

              <input
                type="text"
                name="email"
                value={
                  formData.email
                }
                onChange={
                  handleChange
                }
                placeholder="Enter email or mobile"
                className="w-full border border-gray-200 rounded-2xl px-5 py-4 outline-none focus:border-yellow-500"
              />
            </div>

            {/* Password */}
            <div>
              <label className="font-medium text-sm block mb-2">
                Password
              </label>

              <div className="relative">

                <input
                  type={
                    showPassword
                      ? "text"
                      : "password"
                  }
                  name="password"
                  value={
                    formData.password
                  }
                  onChange={
                    handleChange
                  }
                  placeholder="Enter password"
                  className="w-full border border-gray-200 rounded-2xl px-5 py-4 pr-14 outline-none focus:border-yellow-500"
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowPassword(
                      !showPassword
                    )
                  }
                  className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-500"
                >
                  {showPassword ? (
                    <FaEyeSlash />
                  ) : (
                    <FaEye />
                  )}
                </button>

              </div>
            </div>

            {/* Button */}
            <button
              type="submit"
              className="w-full bg-yellow-500 hover:bg-yellow-600 transition py-4 rounded-2xl text-black font-semibold text-lg shadow-lg"
            >
              Login
            </button>

          </form>

        </motion.div>

      </div>

    </div>
  );
};

export default Login;