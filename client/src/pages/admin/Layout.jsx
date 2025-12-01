import React from "react";
import { Outlet } from "react-router-dom";
import { assets } from "../../assets/assets";
import Sidebar from "../../components/admin/Sidebar";
import { useAppContext } from "../../context/AppContext";

const Layout = () => {
  const { axios, setToken, navigate } = useAppContext();

  // Logout handler
  const logout = () => {
    localStorage.removeItem("token");
    axios.defaults.headers.common["Authorization"] = null;
    setToken(null);
    navigate("/");
  };

  return (
    <>
      {/* ------------------ TOP NAV ------------------ */}
      <div
        className="flex items-center justify-between py-2 h-[70px] px-4 sm:px-12
                   bg-gray-900/80 backdrop-blur-md border-b border-gray-800 
                   shadow-lg shadow-black/30"
      >
        <img
          src={assets.logo}
          alt="Logo"
          className="w-32 sm:w-40 cursor-pointer brightness-110 hover:opacity-80 transition"
          onClick={() => navigate("/")}
        />

        <button
          onClick={logout}
          className="text-sm px-10 py-2.5 bg-indigo-500 hover:bg-indigo-600 
                     rounded-full text-white cursor-pointer transition-all
                     shadow-md shadow-indigo-500/25 active:scale-95"
        >
          Logout
        </button>
      </div>

      {/* ------------------ BODY (SIDEBAR + CONTENT) ------------------ */}
      <div className="flex h-[calc(100vh-70px)] bg-gray-950">
        <Sidebar />
        <Outlet />
      </div>
    </>
  );
};

export default Layout;
