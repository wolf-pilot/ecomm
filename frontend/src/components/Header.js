import React from "react";
import logo from "../asset/logo.png";
import { Link, NavLink } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { setToken, setUser } from "../store/userSlice";
import toast from "react-hot-toast";

const Header = () => {
  const serverUrl = process.env.REACT_APP_SERVER_URL;
  const user = useSelector((state) => state.user);

  const dispatch = useDispatch();

  const handleLogout = async () => {
    try {
      const userLoggedOut = await axios.get(serverUrl + "/api/logout");
      if (userLoggedOut.data.success && userLoggedOut.data.logout) {
        localStorage.clear();
        dispatch(setUser({ name: "", email: "" }));
        dispatch(setToken(null));
        toast.success("Logged out successfully!");
      } else {
        toast.error("Logout failed. Please try again.");
      }
    } catch (error) {
      console.error("Logout error:", error);
      toast.error("An error occurred during logout. Please try again.");
    }
  };

  return (
    <header className="fixed h-16 w-full shadow-md bg-white flex items-center px-5 justify-between">
      <div>
        <img src={logo} alt="Logo" width={120} />
      </div>

      <div className="flex gap-6 items-center justify-evenly">
        <nav className="hidden md:flex gap-6 items-center text-lg font-semibold">
          <NavLink
            to={"/"}
            className={({ isActive }) =>
              `${isActive ? "font-bold text-green-700" : ""}`
            }
          >
            Home
          </NavLink>
          <NavLink
            to={"/menu"}
            className={({ isActive }) =>
              `${isActive ? "font-bold text-green-700" : ""}`
            }
          >
            Menu
          </NavLink>
          <NavLink
            to={"/contact"}
            className={({ isActive }) =>
              `${isActive ? "font-bold text-green-700" : ""}`
            }
          >
            Contact Us
          </NavLink>
          <NavLink
            to={"/about"}
            className={({ isActive }) =>
              `${isActive ? "font-bold text-green-700" : ""}`
            }
          >
            About Us
          </NavLink>
          <NavLink
            to={"/admin"}
            className={({ isActive }) =>
              `${isActive ? "font-bold text-green-700" : ""}`
            }
          >
            Admin
          </NavLink>
        </nav>

        {user.email ? (
          <button
            onClick={handleLogout}
            className="bg-green-600 border-green-700 text-white lg:px-4 lg:py-2 px-3 py-1.5 rounded-md font-semibold text-sm lg:text-base"
          >
            Logout
          </button>
        ) : (
          <Link
            to={"login"}
            className="bg-green-600 border-green-700 text-white px-4 py-2 rounded-md font-semibold"
          >
            Login
          </Link>
        )}
      </div>
    </header>
  );
};

export default Header;
