import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Container, Table, Button, Form } from "react-bootstrap";
import { useUserContext } from "../context/UserContext";
import { HouseFill, Shop } from "react-bootstrap-icons"; 
import axios from "axios";

const DashboardPage = () => {
  const { user, logout } = useUserContext();
  const [order, setOrder] = useState([]);
  const navigate = useNavigate();
  const username = user?.username || "User";
  const [reviews, setReviews] = useState({});
  const [messages, setMessages] = useState({});

  const fetchLatestOrder = async () => {
    try {
      const res = await axios.get(`http://localhost:8000/orders/latest?user_id=${user.id}`);
      setOrder(res.data);
    } catch (err) {
      console.error("Error fetching latest order", err);
    }
  };

  useEffect(() => {
    if (user?.id) {
      fetchLatestOrder();
    }
  }, [user]);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const handleReviewChange = (productId, field, value) => {
    setReviews((prev) => ({
      ...prev,
      [productId]: {
        ...prev[productId],
        [field]: value,
      },
    }));
  };

  const handleSubmitReview = async (productId) => {
    const { rating, comment } = reviews[productId] || {};

    if (!rating || !comment?.trim()) {
      setMessages((prev) => ({
        ...prev,
        [productId]: "Please provide both rating and comment.",
      }));
      return;
    }

    try {
      await axios.post("http://localhost:8000/reviews/ratings", {
        user_id: user.id,
        product_id: productId,
        rating,
        comment,
      });

      setMessages((prev) => ({
        ...prev,
        [productId]: "Review submitted successfully!",
      }));

      // Remove review form after submission
      setReviews((prev) => {
        const updated = { ...prev };
        delete updated[productId];
        return updated;
      });

      // Refresh orders to reflect submitted review
      fetchLatestOrder();
    } catch (err) {
      console.error("Review submit error:", err);
      setMessages((prev) => ({
        ...prev,
        [productId]: "Error submitting review",
      }));
    }
  };

  const renderStars = (productId, editable = false, savedRating = 0) => {
    const currentRating = reviews[productId]?.rating || 0;

    return (
      <div>
        {[1, 2, 3, 4, 5].map((i) => (
          <i
            key={i}
            className={`bi ${
              i <= (editable ? currentRating : savedRating)
                ? "bi-star-fill text-warning"
                : "bi-star text-secondary"
            }`}
            style={{
              fontSize: "1.2rem",
              marginRight: "2px",
              cursor: editable ? "pointer" : "default",
            }}
            onClick={() =>
              editable &&
              handleReviewChange(productId, "rating", i)
            }
          ></i>
        ))}
      </div>
    );
  };

  const totalAmount = order.reduce((sum, item) => sum + item.total_price, 0);

  return (
    <div style={{ backgroundColor: "#f5f5f5", minHeight: "100vh" }}>
      {/* Navbar - Updated to match HomePage / CartPage */}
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

          {/* Cart Button */}
          <Link
            to="/cart"
            className="btn btn-outline-success btn-sm d-inline-flex align-items-center"
            style={{ height: "36px" }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "green";
              e.currentTarget.style.color = "white";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "transparent";
              e.currentTarget.style.color = "green";
            }}
          >
            <i className="bi bi-cart-fill me-1" style={{ fontSize: "1rem" }}></i>
            Cart
          </Link>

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

      {/* Rest of the Dashboard content remains the same */}
      <Container className="mt-5 mb-5">
        <h3 className="mb-4">
          Dear <span className="text-primary">{user?.username || "User"}</span>, here is the summary of your confirmed order:
        </h3>

        {/* Order Summary Table */}
        <Table striped bordered hover className="mt-4">
          <thead>
            <tr>
              <th>#</th>
              <th>Product</th>
              <th>Quantity</th>
              <th>Price per item</th>
              <th>Total</th>
            </tr>
          </thead>
          <tbody>
            {order.map((item, index) => (
              <tr key={index}>
                <td>{index + 1}</td>
                <td>{item.product_name}</td>
                <td>{item.quantity}</td>
                <td>₹{item.price_per_item.toFixed(2)}</td>
                <td>₹{item.total_price.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </Table>

        <h5 className="mt-4">
          Total Amount: <span className="text-success">₹{totalAmount.toFixed(2)}</span>
        </h5>

        {/* Separate Review Section */}
        <h4 className="mt-5 mb-3">Leave Reviews for Your Purchased Products</h4>
        {order.map((item) =>
          item.review_exists ? (
            <div key={item.product_id} className="p-3 mb-3 border rounded bg-light">
              <strong>{item.product_name}</strong> - <span className="text-success">Review added</span>
            </div>
          ) : (
            <div key={item.product_id} className="p-3 mb-3 border rounded bg-white">
              <strong>{item.product_name}</strong>
              <div className="mt-2 mb-2">{renderStars(item.product_id, true)}</div>
              <Form.Control
                as="textarea"
                rows={2}
                placeholder="Write your comment"
                value={reviews[item.product_id]?.comment || ""}
                onChange={(e) =>
                  handleReviewChange(item.product_id, "comment", e.target.value)
                }
              />
              <Button
                variant="outline-primary"
                size="sm"
                className="mt-2"
                onClick={() => handleSubmitReview(item.product_id)}
              >
                Submit Review
              </Button>
              {messages[item.product_id] && (
                <div className="text-muted mt-1 fst-italic">{messages[item.product_id]}</div>
              )}
            </div>
          )
        )}
        <h3 className="mb-4">
          Thank you, <span className="text-center text-primary">{username}</span>!
        </h3>
        <h4 className="text-center text-info mt-5">Happy Shopping :)</h4>
      </Container>
    </div>
  );
};

export default DashboardPage;
