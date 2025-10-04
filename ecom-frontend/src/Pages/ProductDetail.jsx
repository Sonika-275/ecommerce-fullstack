import { useParams, useNavigate } from 'react-router-dom';
import { useUserContext } from '../context/UserContext';
import { addCartItem } from '../services/CartService';
import { useState, useEffect } from 'react';
import axios from 'axios';
import { HouseFill, Shop } from 'react-bootstrap-icons';

const ProductDetail = () => {
  const { id } = useParams();
  const { user } = useUserContext();

  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState('');
  const [averageRating, setAverageRating] = useState(0);
  const [reviews, setReviews] = useState([]);

  const navigate = useNavigate();

  useEffect(() => {
    axios.get(`http://localhost:8000/products/${id}`)
      .then(res => setProduct(res.data))
      .catch(() => setMessage("Failed to load product."));

    axios.get(`http://localhost:8000/reviews/${id}`)
      .then(res => {
        setReviews(res.data);
        if (res.data.length) {
          const avg = res.data.reduce((sum, r) => sum + r.rating, 0) / res.data.length;
          setAverageRating(avg);
        }
      });
  }, [id]);

  const handleAddToCart = async () => {
    if (!user || !user.id) {
      setMessage("You must be logged in to add items to the cart.");
      return;
    }

    const item = {
      user_id: user.id,
      product_id: parseInt(id),
      quantity: parseInt(quantity)
    };

    try {
      await addCartItem(item);
      setMessage("Added to cart successfully!");
    } catch {
      setMessage("Failed to add to cart.");
    }
  };

  const renderStars = (rating) => {
    const totalStars = 5;
    return (
      <span className="text-warning" style={{ fontSize: "1rem" }}>
        {"★".repeat(Math.round(rating))}
        {"☆".repeat(totalStars - Math.round(rating))}
      </span>
    );
  };

  if (!product) return <div className="text-center mt-5">Loading...</div>;

  return (
    <div style={{ backgroundColor: "#f7fff0", minHeight: "100vh", paddingBottom: "50px" }}>
      {/* Navbar */}
      <nav
        className="navbar navbar-light px-4"
        style={{ backgroundColor: "#cce6ff", minHeight: "90px" }}
      >
        <span
          className="navbar-brand fw-bold d-flex align-items-center"
          style={{ fontSize: "2rem", gap: "10px" }}
        >
          <Shop size={30} /> ECOM STORE
        </span>
        <div className="d-flex align-items-center gap-3" style={{ fontSize: "1.1rem" }}>
          
          <button
            className="btn btn-outline-primary btn-sm d-inline-flex align-items-center"
            style={{ height: "38px" }}
            onClick={() => navigate("/store")}
          >
            <HouseFill className="me-1" /> Home
          </button>

          <button
            className="btn btn-outline-success btn-sm d-inline-flex align-items-center"
            style={{ height: "38px" }}
            onClick={() => navigate("/cart")}
          >
            <i className="bi bi-cart-fill me-1"></i> Cart
          </button>

          <button
            className="btn btn-outline-secondary btn-sm d-inline-flex align-items-center"
            style={{ height: "38px" }}
            onClick={() => navigate(`/products/${id}/reviews`)}
          >
            <i className="bi bi-bag-check me-1"></i> See Reviews
          </button>
        </div>
      </nav>

      {/* Product Section */}
      <div className="container mt-5">
        <div className="row">
          {/* Left: Image & Add to Cart */}
          <div className="col-md-6 d-flex flex-column align-items-center">
            {product.image ? (
              <img
                src={product.image}
                alt={product.name}
                className="img-fluid rounded shadow-sm mb-4"
                style={{ maxHeight: '400px', objectFit: 'contain' }}
              />
            ) : (
              <div className="text-muted mb-4">No image available</div>
            )}

            <div className="w-75">
              <label htmlFor="quantity" className="form-label fw-semibold">Quantity:</label>
              <input
                type="number"
                id="quantity"
                className="form-control mb-3"
                min="1"
                max={product.in_stock}
                value={quantity}
                onChange={(e) => setQuantity(parseInt(e.target.value))}
              />

              <button
                className="btn btn-primary w-100"
                onClick={handleAddToCart}
                disabled={quantity < 1 || quantity > product.in_stock}
              >
                Add to Cart
              </button>

              {message && (
                <div className="alert alert-info mt-3 text-center">
                  {message}
                </div>
              )}
            </div>
          </div>

          {/* Right: Product Info & Average Rating */}
          <div className="col-md-6">
            <h2 className="fw-bold mb-3">{product.name}</h2>
            <p><strong>Description:</strong> {product.description}</p>
            <p><strong>Category:</strong> {product.category}</p>
            <p><strong>Price:</strong> ₹{product.price}</p>
            <p><strong>Stock:</strong> {product.in_stock}</p>

            <div className="p-4 bg-white border rounded shadow-sm mt-4 text-center">
              <h5 className="text-primary fw-bold mb-3">⭐ Average Rating</h5>
              <h2 className="display-6 text-warning">{averageRating.toFixed(1)} / 5</h2>
              <p className="text-muted">{reviews.length} reviews</p>
              <div>{renderStars(averageRating)}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
