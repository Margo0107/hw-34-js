import React from "react";
import { useLocation } from "react-router-dom";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import "../Preview.css";

function PreviewProducts() {
  const location = useLocation();
  const products = location.state?.products || [];

  return (
    <div className="preview-page">
      <h2>Product Preview</h2>
      <div className="products-grid">
        {products.length === 0 ? (
          <p>No products available</p>
        ) : (
          products.map((p) => (
            <div className="products-card" key={p.id}>
              <img src={p.photo} alt={p.name} className="product-img" />
              <h3>{p.name}</h3>
              <div className="num-price">
                <p className="price">{p.price} ₴</p>
                <p className="qty">Number: {p.quantity}</p>
              </div>
              <p className="status">
                Ready to ship
                <ShoppingCartIcon style={{ fontSize: 20, marginLeft: 5 }} />
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
export default PreviewProducts;
