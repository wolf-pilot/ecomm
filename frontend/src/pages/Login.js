import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import { useDispatch } from "react-redux";
import { setToken } from "../store/userSlice";

const Login = () => {
  // Server URL
  const serverUrl = process.env.REACT_APP_SERVER_URL;
  const [user, setUser] = useState({
    email: "",
    password: "",
  });

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleForm = async (e) => {
    // submit form using axios
    e.preventDefault();
    axios
      .post(serverUrl + "/api/login", user)
      .then((response) => {
        if (response.data.success) {
          toast.success(response.data.message);
          localStorage.setItem("token", response.data.token);
          dispatch(setToken(response.data.token));
          navigate("/");
        } else {
          toast.error(response.data.message);
        }
      })
      .catch((error) => console.error(error));
  };

  return (
    <div className="mt-10">
      <div className="w-full bg-white p-4 max-w-md mx-auto shadow-sm rounded-lg">
        <p className="text-center text-lg mb-3">
          Welcome to <span className="text-green-500 font-semibold">Eat </span>
          <span className="text-green-800 font-bold">Avenue</span>
        </p>
        <form className="grid gap-3 py-3" onSubmit={handleForm}>
          <div className="grid gap-1">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Enter your email address"
              className="bg-slate-200 p-3 px-2 rounded-md"
              onChange={handleChange}
              required
            />
          </div>
          <div className="grid gap-2">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              placeholder="Enter your password"
              className="bg-slate-200 p-3 px-2 rounded-md"
              onChange={handleChange}
              required
            />
          </div>
          <div className="grid gap-2">
            <button className="w-full p-3 mt-2 bg-green-600 text-white font-semibold rounded hover:bg-green-700">
              Login
            </button>
          </div>
          <p>
            Don't have Account.?{" "}
            <Link
              className="px-2 text-green-600 font-semibold"
              to={"/register"}
            >
              Register Now
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
