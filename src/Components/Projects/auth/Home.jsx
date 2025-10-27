// src/Home.jsx
import React from "react";
// import  {useAuth}  from "./Auth";
import useAuth from "./Auth";
const Home = () => {
  const { user, logout } = useAuth();
  return (
    <div className="p-6">
      <h1>Welcome, {user?.email} 🎉</h1>
      <button onClick={logout} className="bg-red-500 text-white px-4 py-2 rounded mt-3">
        Logout
      </button>
    </div>
  );
};

export default Home;