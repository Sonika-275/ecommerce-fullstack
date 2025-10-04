import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useUserContext } from "../context/UserContext";
import { HouseFill, Shop } from "react-bootstrap-icons"; // Added Shop icon
import axios from "axios";

const ProfilePage = () => {
  const navigate = useNavigate();
  const { user, logout } = useUserContext();
  const [orders, setOrders] = useState([]);
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [message, setMessage] = useState("");
  const [profileData, setProfileData] = useState("");

  useEffect(() => {
    if (!user?.id) return;

    const fetchProfile = async () => {
      try {
        const res = await fetch(`http://localhost:8000/users/profile/${user.id}`);
        const data = await res.json();
        setProfileData(data);
      } catch (error) {
        console.error("Failed to fetch profile", error);
      }
    };

    fetchProfile();
  }, [user]);

  useEffect(() => {
    if (user?.id) {
      axios
        .get(`http://localhost:8000/orders/history/${user.id}`)
        .then((res) => setOrders(res.data))
        .catch(() => setOrders([]));
    }
  }, [user]);

  const handleChangePassword = (e) => {
    e.preventDefault();
    axios
      .post("http://localhost:8000/users/change-password", {
        user_id: user.id,
        old_password: oldPassword,
        new_password: newPassword,
      })
      .then(() => setMessage("Password changed successfully!"))
      .catch(() => setMessage("Failed to change password."));
  };

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div style={{ backgroundColor: "#f5f5f5", minHeight: "100vh" }}>
      {/* Navbar - Updated to match HomePage/CartPage style */}
      <nav
        className="navbar navbar-light px-4"
        style={{ backgroundColor: "#cce6ff", minHeight: "80px" }}
      >
        <span
          className="navbar-brand d-flex align-items-center fw-bold"
          style={{ fontSize: "2rem", gap: "10px" }}
        >
          <Shop size={30} /> ECOM STORE
        </span>

        <div className="d-flex align-items-center gap-3 ms-auto">
          {/* Home Button */}
          <button
            onClick={() => navigate("/store")}
            className="btn btn-outline-primary btn-sm d-inline-flex align-items-center"
            style={{ height: "36px" }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "#3399ff";
              e.currentTarget.style.color = "white";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "transparent";
              e.currentTarget.style.color = "#3399ff";
            }}
          >
            <HouseFill className="me-1" />
            Home
          </button>

          {/* Logout Button */}
          <button
            className="btn btn-outline-danger btn-sm d-inline-flex align-items-center"
            style={{ height: "36px" }}
            onClick={handleLogout}
          >
            <i className="bi bi-box-arrow-right me-1"></i>
            Logout
          </button>
        </div>
      </nav>

      {/* Profile Section */}
      <div className="container mt-5">
        <div className="bg-white shadow rounded p-4 mx-auto" style={{ maxWidth: "600px" }}>
          <h3 className="text-center mb-4 text-primary">Your Profile</h3>

          {/* Avatar */}
          <div className="text-center mb-4">
            <img
              src={`https://ui-avatars.com/api/?name=${encodeURIComponent(user?.username || "User")}`}
              alt="avatar"
              className="rounded-circle"
              width="100"
              height="100"
            />
          </div>

          <div className="mb-2"><strong>Username:</strong> {user?.username}</div>
          <p><strong>Email:</strong> {profileData.email}</p>

          {/* Order History */}
          <div className="mt-4">
            <h5 className="text-secondary">🛒 Order History</h5>
            {orders.length === 0 ? (
              <p className="text-muted">No orders placed yet.</p>
            ) : (
              <ul className="list-group">
                {orders.map((order, index) => (
                  <li key={index} className="list-group-item">
                    {order.product_name} × {order.quantity} — ₹{order.total_price}
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Change Password */}
          <div className="mt-5">
            <h5 className="text-secondary">🔒 Change Password</h5>
            <form onSubmit={handleChangePassword}>
              <div className="mb-3">
                <input
                  type="password"
                  className="form-control"
                  placeholder="Current Password"
                  value={oldPassword}
                  onChange={(e) => setOldPassword(e.target.value)}
                  required
                />
              </div>
              <div className="mb-3">
                <input
                  type="password"
                  className="form-control"
                  placeholder="New Password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  required
                />
              </div>
              <button type="submit" className="btn btn-primary w-100">Update Password</button>
            </form>
            {message && <div className="mt-2 text-center text-success">{message}</div>}
          </div>

          <div className="text-center mt-4">
            <small className="text-muted">Your profile details are secure and editable anytime.</small>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
