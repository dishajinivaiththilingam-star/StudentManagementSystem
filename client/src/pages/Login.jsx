import { useState } from "react";

import { useNavigate } from "react-router-dom";

import toast from "react-hot-toast";

import { loginAdmin } from "../services/authService";

const Login = () => {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);


  // HANDLE INPUT
  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

  };


  // HANDLE LOGIN
  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      setLoading(true);

      const data = await loginAdmin(formData);

      // SAVE TOKEN
      localStorage.setItem(
        "token",
        data.token
      );

      // SAVE ADMIN
      localStorage.setItem(
        "admin",
        JSON.stringify(data.admin)
      );

      toast.success("Login Success");

      // REDIRECT
      navigate("/dashboard");

    } catch (error) {

      toast.error(
        error.response?.data?.message ||
        "Login Failed"
      );

    } finally {

      setLoading(false);

    }
  };



  return (
    <div className="h-screen flex items-center justify-center bg-slate-900">

      <div className="bg-slate-800 p-10 rounded-xl w-[400px] shadow-lg">

        <h1 className="text-3xl font-bold mb-6 text-center text-white">
          Admin Login
        </h1>

        <form
          onSubmit={handleSubmit}
          className="space-y-4"
        >

          <input
            type="email"
            name="email"
            placeholder="Email"
            onChange={handleChange}
            className="w-full p-3 rounded bg-slate-700 text-white outline-none"
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            onChange={handleChange}
            className="w-full p-3 rounded bg-slate-700 text-white outline-none"
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 p-3 rounded text-white"
          >

            {
              loading
              ? "Loading..."
              : "Login"
            }

          </button>

        </form>

      </div>

    </div>
  );
};

export default Login;