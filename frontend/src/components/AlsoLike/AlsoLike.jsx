import React from "react";
import "./AlsoLike.css";
import Product from "../Product/Product";

function AlsoLike({ products }) {
  return (
    <div className="also-like-section">
      <h2>You may also like</h2>
      <div className="also-like-grid">
        {products.map((product) => (
          <Product key={product._id} product={product} />
        ))}
      </div>
    </div>
  );
}

export default AlsoLike;
