import axios from "axios";

const API_BASE = "http://localhost:8000/reviews";

const ReviewService = {
  // Fetch all reviews for a product
  getReviews: async (productId) => {
    try {
      const response = await axios.get(`${API_BASE}/${productId}`);
      return response.data;
    } catch (error) {
      console.error("Error fetching reviews:", error);
      return [];
    }
  },
};

export default ReviewService;
