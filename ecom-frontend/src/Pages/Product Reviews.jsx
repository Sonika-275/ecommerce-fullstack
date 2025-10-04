import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Container, Card, Spinner } from "react-bootstrap";
import { HouseFill, ArrowLeft, Shop } from "react-bootstrap-icons";
import ReviewService from "../services/ReviewService"; 
import axios from "axios";

const ProductReviewsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch product using Axios (still one-off)
        const prodRes = await axios.get(`http://localhost:8000/products/${id}`);
        setProduct(prodRes.data);

        // Fetch reviews using the service
        const reviewData = await ReviewService.getReviews(id);
        setReviews(reviewData);
      } catch (err) {
        console.error("Failed to fetch product or reviews", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  if (loading)
    return (
      <div className="text-center mt-5">
        <Spinner animation="border" /> Loading...
      </div>
    );

  if (!product) return <div className="container mt-5">Product not found</div>;

  const renderStars = (rating) => {
    const totalStars = 5;
    return (
      <span className="text-warning" style={{ fontSize: "1rem" }}>
        {"★".repeat(Math.round(rating))}
        {"☆".repeat(totalStars - Math.round(rating))}
      </span>
    );
  };

  return (
    <div style={{ backgroundColor: "#f5f5f5", minHeight: "100vh" }}>
      <nav
        className="navbar navbar-light px-4"
        style={{
          backgroundColor: "#cce6ff",
          minHeight: "80px",
          boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
        }}
      >
        <span
          className="navbar-brand fw-bold d-flex align-items-center"
          style={{ fontSize: "2rem", gap: "10px" }}
        >
          <Shop size={30} /> ECOM STORE
        </span>
        <div className="d-flex align-items-center gap-3" style={{ fontSize: "1.1rem" }}>
          <button
            className="btn btn-outline-primary btn-sm"
            onClick={() => navigate("/store")}
            style={{ height: "36px" }}
          >
            <HouseFill className="me-1" /> Home
          </button>

          <button
            className="btn btn-outline-secondary btn-sm"
            onClick={() => navigate(-1)}
            style={{ height: "36px" }}
          >
            <ArrowLeft className="me-1" /> Back
          </button>
        </div>
      </nav>

      <Container className="mt-5">
        <Card className="mb-4 shadow-sm">
          <Card.Body className="d-flex flex-column flex-md-row align-items-center">
            {product.image && (
              <img
                src={product.image}
                alt={product.name}
                className="img-fluid rounded mb-3 mb-md-0"
                style={{ maxHeight: "200px", objectFit: "contain", marginRight: "20px" }}
              />
            )}
            <div>
              <h2 className="fw-bold">{product.name}</h2>
              <p>{product.description}</p>
              <p>
                <strong>Price:</strong> ₹{product.price} &nbsp;|&nbsp;
                <strong>Category:</strong> {product.category || "N/A"}
              </p>
            </div>
          </Card.Body>
        </Card>

        <h4 className="mb-3">Reviews ({reviews.length})</h4>
        {reviews.length === 0 && <p>No reviews yet</p>}
        {reviews
          .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
          .map((r, i) => (
            <Card key={i} className="mb-3 shadow-sm">
              <Card.Body>
                <Card.Title className="fw-bold">{r.username}</Card.Title>
                <Card.Subtitle className="mb-2">{renderStars(r.rating)}</Card.Subtitle>
                <Card.Text>{r.comment}</Card.Text>
              </Card.Body>
              <Card.Footer className="text-muted">{r.created_at}</Card.Footer>
            </Card>
          ))}
      </Container>
    </div>
  );
};

export default ProductReviewsPage;
