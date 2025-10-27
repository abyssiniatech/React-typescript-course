// src/App.jsx
import React from "react";
import { BrowserRouter as  Router, Routes, Route, Link } from "react-router-dom";
// import { AuthProvider } from "./Auth";
import {AuthProvider} from "./Components/Projects/auth/Auth"
import Home from "./Components/Projects/auth/Home"
import Login  from "./Components/Projects/auth/Login"
import Register from  "./Components//Projects/auth/Register"
import ProtectedRoute from "./Components/Projects/auth/Auth";

const App = () => {
  return (
    <AuthProvider>
      <Router>
        <nav className="p-4 bg-gray-200 flex gap-4">
          <Link to="/">Home</Link>
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
        </nav>

        <Routes>
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <Home />
              </ProtectedRoute>
            }
          />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
};

export default App;
