import React, { useEffect, useState } from "react";
import { getCartItems, removeCartItem } from "../services/CartService";
import { useUserContext } from "../context/UserContext";
import { Container, Row, Col, Card, Button, Alert } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { confirmOrder } from "../services/OrderService";
import { useCartContext } from "../context/CartContext";
import { Shop, HouseFill } from "react-bootstrap-icons";

const CartPage = () => {
  const { user } = useUserContext();
  const { cartItems, setCartItems } = useCartContext();
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    if (user?.id) loadCartItems(user.id);
    else setError("User not logged in.");
  }, [user]);

  const loadCartItems = async (userId) => {
    try {
      const data = await getCartItems(userId);
      setCartItems(data);
    } catch {
      setError("Failed to load cart items.");
    }
  };

  const handleRemove = async (cartId) => {
    try {
      await removeCartItem(cartId);
      loadCartItems(user.id);
    } catch {
      setError("Failed to remove item.");
    }
  };

  const handleConfirm = async () => {
    try {
      await confirmOrder(user.id);
      setCartItems([]);
      navigate("/dashboard");
    } catch {
      alert("Order confirmation failed.");
    }
  };

  const total = cartItems.reduce((acc, item) => acc + item.total_price, 0);
  const formattedTotal = total.toFixed(2);

  return (
    <div style={{ backgroundColor: "#f5f5f5", minHeight: "100vh" }}>
      {/* Navbar */}
      <nav
        className="navbar navbar-light px-4"
        style={{ backgroundColor: "#cce6ff", minHeight: "80px" }}
      >
        <span className="navbar-brand d-flex align-items-center fw-bold" style={{ fontSize: "2rem", gap: "10px" }}>
          <Shop size={30} /> ECOM STORE
        </span>
        <div className="d-flex align-items-center gap-3" style={{ fontSize: "1.1rem" }}>
          

          <Button
            variant="outline-primary"
            size="sm"
            onClick={() => navigate("/store")}
            className="d-flex align-items-center"
          >
            <HouseFill className="me-1" /> Home
          </Button>

          <Button
            variant="outline-success"
            size="sm"
            onClick={() => navigate("/dashboard")}
            className="d-flex align-items-center"
          >
            <i className="bi bi-bag-check me-1"></i> My Orders
          </Button>

          <Button
            variant="outline-primary"
            size="sm"
            onClick={() => navigate("/profile")}
            className="d-flex align-items-center"
          >
            <i className="bi bi-person-circle me-1"></i> Profile
          </Button>
        </div>
      </nav>

      {/* Main Cart Section */}
      <Container className="mt-4">
        {error && <Alert variant="danger">{error}</Alert>}

        {cartItems.length === 0 ? (
          <p className="text-center text-muted fs-5">Your cart is empty.</p>
        ) : (
          <>
            <h2 className="fw-bold text-primary mb-4">Your Cart</h2>
            <Row>
              {cartItems.map((item) => (
                <Col md={4} key={item.cart_id} className="mb-4">
                  <Card className="shadow-sm h-100 border rounded">
                    {item.image ? (
                      <Card.Img
                        variant="top"
                        src={item.image}
                        alt={item.product_name}
                        style={{ height: "200px", objectFit: "cover" }}
                        className="rounded-top"
                      />
                    ) : (
                      <div
                        className="d-flex align-items-center justify-content-center bg-light text-muted"
                        style={{ height: "200px" }}
                      >
                        No Image Available
                      </div>
                    )}
                    <Card.Body>
                      <Card.Title>{item.product_name}</Card.Title>
                      <Card.Text>
                        <strong>Price:</strong> ₹{item.price_per_item} <br />
                        <strong>Quantity:</strong> {item.quantity} <br />
                        <strong>Total:</strong> <span className="text-success fw-semibold">₹{item.total_price}</span>
                      </Card.Text>
                      <div className="d-grid">
                        <Button variant="danger" size="sm" onClick={() => handleRemove(item.cart_id)}>
                          Remove from Cart
                        </Button>
                      </div>
                    </Card.Body>
                  </Card>
                </Col>
              ))}
            </Row>

            {/* Total and Confirm Orders */}
            <div className="mt-4 text-end">
              <h4>
                Total Amount: <span className="text-success fw-bold">₹{formattedTotal}</span>
              </h4>
              <Button variant="success" className="mt-2 px-4" onClick={handleConfirm}>
                Confirm Orders
              </Button>
            </div>
          </>
        )}
      </Container>
    </div>
  );
};

export default CartPage;
