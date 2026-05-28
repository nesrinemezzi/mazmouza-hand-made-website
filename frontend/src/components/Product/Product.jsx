import React from "react";
import "./Product.css";
import { Link } from "react-router-dom";
import backendUrl from "../../../../admin/src/config/api";

function Product({ product }) {
  const getPriceRange = (sizes) => {
    const prices = sizes.map((s) => s.price);
    const min = Math.min(...prices);
    const max = Math.max(...prices);

    return `${min.toFixed(3)} DT - ${max.toFixed(3)} DT`;
  };
  return (
    <Link to={`/product/${product._id}`} className="product_item">
      <div className="product-img-wrapper">
        <img
          className="product_img"
          src={`${backendUrl}/uploads/${product.image}`}
          alt={product.name}
        />

        {!product.available && <div className="sold-out-badge">Sold out</div>}
      </div>
      <div className="shop-product-details">
        <p className="product_name">{product.name}</p>
        {product.type === "multi_size" ? (
          <p className="product_price">{getPriceRange(product.sizes)}</p>
        ) : (
          <p className="product_price">{product.price.toFixed(3)} DT</p>
        )}
      </div>
    </Link>
  );
}

export default Product;
