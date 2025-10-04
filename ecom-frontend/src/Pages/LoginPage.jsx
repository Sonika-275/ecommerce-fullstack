import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { useUserContext } from "../context/UserContext";
import { Shop } from "react-bootstrap-icons"; 

const LoginPage = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { login } = useUserContext();
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const response = await axios.post("http://127.0.0.1:8000/users/login", {
        username,
        password,
      });

      login({ id: response.data.id, username: response.data.username });
      setTimeout(() => {
        navigate("/store");
      }, 100); 
    } 
    catch (err) {
      console.error("Login error:", err);
      setError("Invalid username or password.");
    }
  };

  return (
    <div style={{ backgroundColor: "#f5f5f5", minHeight: "100vh" }}>

      {/* Navbar */}
      <nav className="navbar navbar-light px-4" style={{ backgroundColor: "#cce6ff", minHeight: "80px" }}>
        <span className="navbar-brand d-flex align-items-center fw-bold" style={{ fontSize: "2rem", gap: "10px" }}>
          <Shop size={30} /> ECOM STORE
        </span>
      </nav>

      {/* Login Box */}
      <div className="d-flex justify-content-center align-items-center" style={{ minHeight: "calc(100vh - 80px)" }}>
        <div className="bg-white shadow rounded p-5" style={{ width: "100%", maxWidth: "500px" }}>
          <h2 className="text-center mb-4 text-primary fw-bold">Sign In</h2>

          <form onSubmit={handleLogin}>
            <div className="mb-3">
              <label className="form-label">Username</label>
              <input
                type="text"
                className="form-control"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Password</label>
              <input
                type="password"
                className="form-control"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            {error && <div className="alert alert-danger py-1">{error}</div>}

            <button type="submit" className="btn btn-primary w-100">Sign In</button>
          </form>

          <div className="mt-3 text-center">
            <small>New user? <Link to="/register">Register here</Link></small>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
