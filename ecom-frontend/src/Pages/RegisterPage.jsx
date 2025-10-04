import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { Shop } from "react-bootstrap-icons"; 

const RegisterPage = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      await axios.post("http://127.0.0.1:8000/users/register", {
        username: form.username,
        password: form.password,
        email: form.email,
      });

      alert("Registration successful! Please log in.");
      navigate("/");
    } catch (err) {
      setError("Registration failed. Username or email may already exist.");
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

      {/* Register Box */}
      <div className="d-flex justify-content-center align-items-center" style={{ minHeight: "calc(100vh - 80px)" }}>
        <div className="bg-white shadow rounded p-5" style={{ width: "100%", maxWidth: "500px" }}>
          <h2 className="text-center mb-4 text-primary fw-bold">Register</h2>

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Username</label>
              <input
                type="text"
                name="username"
                className="form-control"
                value={form.username}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Email</label>
              <input
                type="email"
                name="email"
                className="form-control"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Password</label>
              <input
                type="password"
                name="password"
                className="form-control"
                value={form.password}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Confirm Password</label>
              <input
                type="password"
                name="confirmPassword"
                className="form-control"
                value={form.confirmPassword}
                onChange={handleChange}
                required
              />
            </div>

            {error && <div className="alert alert-danger py-1">{error}</div>}

            <button type="submit" className="btn btn-primary w-100">Register</button>
          </form>

          <div className="text-center mt-3">
            Already have an account? <Link to="/">Login here</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
