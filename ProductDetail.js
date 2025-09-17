import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    axios
      .get(`https://dummyjson.com/products/${id}`)
      .then((res) => setProduct(res.data))
      .catch((err) => console.error("Error fetching product:", err));
  }, [id]);

  if (!product) return <p>Loading...</p>;

  return (
    <div className="detail-container">
      <Link to="/" className="back-link">← Back to Products</Link>

      <div className="detail-card">
        <div className="detail-image">
          <img src={product.thumbnail} alt={product.title} />
        </div>

        <div className="detail-info">
          <h2>{product.title}</h2>
          <p className="brand">Brand: {product.brand || "N/A"}</p>
          <p className="rating">⭐ {product.rating} / 5</p>
          <p className="description">{product.description}</p>

          <div className="price-section">
            <span className="price">${product.price}</span>
            <span className="discount">{product.discountPercentage}% OFF</span>
          </div>

          <div className="product-details">
            <p><strong>Category:</strong> {product.category}</p>
            <p><strong>Stock:</strong> {product.stock} available</p>
            <p><strong>SKU:</strong> PROD-{product.id}</p>
            <p><strong>Weight:</strong> 500g</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
