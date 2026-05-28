import React from "react";
import { useState, useContext, useEffect } from "react";
import axios from "axios";

import { StoreContext } from "../../context/StoreContext";
import "./ProductDetails.css";
import { assets } from "../../assets/assets";
import backendUrl from "../../../../admin/src/config/api";

function ProductDetails({ product }) {
  const [selectedSize, setSelectedSize] = useState("");

  useEffect(() => {
    if (product.type === "multi_size" && product.sizes?.length > 0) {
      setSelectedSize(product.sizes[0].label);
    }
  }, [product]);

  const { cartItems, addToCart } = useContext(StoreContext);

  const [width, setWidth] = useState("");
  const [height, setHeight] = useState("");

  const isOutOfStock = product.available === false;

  const isCustomInvalid =
    product.type === "custom_size" &&
    (!width || !height || Number(width) <= 0 || Number(height) <= 0);

  const isDisabled = isOutOfStock || isCustomInvalid;

  let options = {};
  if (product.type === "multi_size") {
    options = { size: selectedSize };
  }
  if (product.type === "custom_size") {
    options = {
      dimensions: {
        width,
        height,
      },
    };
  }

  let key = product._id;

  if (options.size) {
    key = `${product._id}-${options.size}`;
  }

  if (options.dimensions) {
    key = `${product._id}-${width}x${height}`;
  }

  const quantity = cartItems[key]?.quantity || 0;

  const flyToCart = (e) => {
    const cart = document.getElementById("cart-icon");
    if (!cart) return;

    const img = document.createElement("img");
    img.src = `${backendUrl}/uploads/${product.image}`;
    img.className = "flying-image";

    const rect = e.target.getBoundingClientRect();
    img.style.left = rect.left + "px";
    img.style.top = rect.top + "px";

    document.body.appendChild(img);

    const cartRect = cart.getBoundingClientRect();

    setTimeout(() => {
      img.style.left = cartRect.left + "px";
      img.style.top = cartRect.top + "px";
      img.style.width = "20px";
      img.style.opacity = "0.5";
    }, 10);

    setTimeout(() => {
      img.remove();
    }, 600);
  };
  return (
    <div className="product-details">
      <div className="product-image">
        <img
          src={`${backendUrl}/uploads/${product.image}`}
          alt={product.name}
        />
      </div>
      <div className="product-info">
        <div className="info-top">
          <p className="title">Mazmouza Hand Made</p>
          <h2 className="product-name">{product.name}</h2>
        </div>
        {(() => {
          if (product.type === "multi_size") {
            const selectedPrice = product.sizes?.find(
              (s) => s.label === selectedSize,
            )?.price;

            return (
              <>
                <div className="info-middle">
                  <p className="product_price">
                    {(selectedPrice ?? 0).toFixed(3)} DT
                  </p>
                  <p className="shipping-details">
                    Shipping calculated at checkout.
                  </p>
                  <p className="shipping-details">
                    Shipping all over Tunisia. Shipping fees is 8 DT
                  </p>
                </div>

                <div className="size-section">
                  <p className="title">Mesures:</p>

                  <div className="sizes">
                    {["S", "M", "L"].map((size) => {
                      const sizeData = product.sizes?.find(
                        (s) => s.label === size,
                      );

                      const isAvailable = !!sizeData;

                      return (
                        <button
                          key={size}
                          disabled={!isAvailable}
                          className={`
            ${selectedSize === size ? "active" : ""}
            ${!isAvailable ? "disabled-size" : ""}
          `}
                          onClick={() => isAvailable && setSelectedSize(size)}
                        >
                          {size}
                        </button>
                      );
                    })}
                  </div>

                  <div className="size-description">
                    {
                      {
                        S: "Size S: 8cm x 8cm x 5cm",
                        M: "Size M: 17cm x 7cm x 8cm",
                        L: "Size L: 21cm x 11cm x 8cm",
                      }[selectedSize]
                    }
                  </div>
                </div>
              </>
            );
          } else if (product.type === "custom_size") {
            return (
              <>
                <div className="info-middle">
                  <p className="product_price">
                    {(product.price ?? 0).toFixed(3)} DT
                  </p>
                  <p className="shipping-details">
                    Shipping calculated at checkout.
                  </p>
                  <p className="shipping-details">
                    Shipping all over Tunisia. Shipping fees is 8 DT
                  </p>
                </div>
                <div className="size-section">
                  <div className="laptop-mesures-legend">
                    <p className="title">Mesures:</p>
                  </div>
                  <div className="laptop-mesures">
                    <input
                      type="number"
                      placeholder="Width..."
                      className="measure-input"
                      value={width}
                      onChange={(e) => setWidth(e.target.value)}
                    />

                    <input
                      type="number"
                      placeholder="Height..."
                      className="measure-input"
                      value={height}
                      onChange={(e) => setHeight(e.target.value)}
                    />
                  </div>
                  <div className="size-description">
                    Please provide the exact dimensions of your laptop, without
                    adding extra measurements.
                  </div>
                </div>
              </>
            );
          } else {
            return (
              <>
                <div className="info-middle">
                  <p className="product_price">
                    {(product.price ?? 0).toFixed(3)} DT
                  </p>
                  <p className="shipping-details">
                    Shipping calculated at checkout.
                  </p>
                  <p className="shipping-details">
                    Shipping all over Tunisia. Shipping fees is 8 DT
                  </p>
                </div>
                <div className="description-section">
                  <p className="description">Description:</p>
                  <p className="description-details">
                    This set includes 3 makeup bags in three sizes: S, M, and L.
                  </p>
                </div>
              </>
            );
          }
        })()}
        <div className="cart-actions">
          <button
            className="add-to-cart-laptop"
            disabled={isDisabled}
            onClick={(e) => {
              if (isDisabled) return;

              addToCart(product._id, options);
              flyToCart(e);
            }}
          >
            {isOutOfStock ? "Sold Out" : "Add to Cart"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
