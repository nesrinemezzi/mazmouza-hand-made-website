import React from "react";
import { useState, useContext, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

import { StoreContext } from "../../context/StoreContext";
import { assets } from "../../assets/assets";
import { product_list } from "../../assets/assets";
import { discount_code, discount_percent } from "../../assets/assets";
import "./CartDrawer.css";
import CartItem from "../CartItem/CartItem";
import backendUrl from "../../../../admin/src/config/api";

function CartDrawer({ isOpen, onClose }) {
  const [products, setProducts] = useState([]);

  const fetchProducts = async () => {
    try {
      const response = await axios.get(`${backendUrl}/api/product`);

      if (response.data.success) {
        setProducts(response.data.products);
      }
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    fetchProducts();
  }, []);

  const {
    cartItems,
    getCartTotal,
    discountApplied,
    setDiscountApplied,
    settings,
  } = useContext(StoreContext);

  const hasItems = Object.keys(cartItems).length > 0;
  const totalItems = Object.values(cartItems).reduce(
    (sum, item) => sum + item.qty,
    0,
  );

  const totalAmount = Object.entries(cartItems).reduce(
    (total, [key, value]) => {
      if (!value || value.qty <= 0) return total;

      const parts = key.split("-");
      const productId = parts[0];
      const extra = parts[1];

      const product = products.find((item) => item._id === productId);

      if (!product) return total;

      let price = product.price;

      if (product.type === "multi_size") {
        const selectedSize = product.sizes.find((s) => s.label === extra);
        price = selectedSize?.price || 0;
      }

      return total + price * value.qty;
    },
    0,
  );

  const [showDiscount, setShowDiscount] = useState(false);
  const [discountInput, setDiscountInput] = useState("");

  const handleApplyDiscount = () => {
    if (discountInput.trim() === settings?.discountCode) {
      setDiscountApplied(true);
    } else {
      alert("Invalid discount code");
    }
  };

  const discountValue = discountApplied
    ? totalAmount * (Number(settings?.discountPercent) / 100)
    : 0;
  const finalTotal = totalAmount - discountValue;

  return (
    <>
      <div
        className={`overlay ${isOpen ? "show" : ""}`}
        onClick={onClose}
      ></div>
      <div className={`cart-drawer ${isOpen ? "open" : ""}`}>
        <div className="cart-header">
          <div className="cart-left">
            <h3>Your Cart</h3>
            {hasItems && <p>{totalItems}</p>}
          </div>
          <div className="cart-right">
            <button onClick={onClose}>
              <img className="cart-closer" src={assets.close} alt="" />
            </button>
          </div>
        </div>

        <div className="cart-content">
          {!hasItems ? (
            <div className="empty-cart">
              <p>Your cart is empty </p>
              <Link to="/shop">
                <button className="continue" onClick={onClose}>
                  Continue shopping
                </button>
              </Link>
            </div>
          ) : (
            <>
              {Object.entries(cartItems).map(([key, value]) => {
                if (!value || value.qty <= 0) return null;

                const parts = key.split("-");
                const extra = parts[1];
                const productId = parts[0];

                return (
                  <CartItem
                    cartKey={key}
                    key={key}
                    productId={productId}
                    extra={extra}
                    qty={value.qty}
                  />
                );
              })}
              <div className="cart-bottom">
                {!discountApplied && (
                  <div className="cart-discount-box">
                    <div className="cart-discount">
                      <p>Discount</p>
                      <p
                        className="discount-plus"
                        onClick={() => setShowDiscount(!showDiscount)}
                      >
                        {showDiscount ? "-" : "+"}
                      </p>
                    </div>
                    {showDiscount && (
                      <div className="discount-box">
                        <input
                          className="discount-box-input"
                          type="text"
                          placeholder="Enter discount code"
                          value={discountInput}
                          onChange={(e) =>
                            setDiscountInput(e.target.value.toUpperCase())
                          }
                        />
                        <button
                          className="discount-box-btn"
                          onClick={handleApplyDiscount}
                        >
                          Apply
                        </button>
                      </div>
                    )}
                  </div>
                )}
                {discountApplied && (
                  <div className="cart-discount-box">
                    <p>Discount applied</p>
                  </div>
                )}

                <div className="cart-total">
                  <div className="cart-total-amount">
                    <p>Estimated total</p>
                    <p>{finalTotal.toFixed(3)} DT</p>
                  </div>
                  <p className="cart-shipping-details">
                    Shipping calculated at checkout
                  </p>
                  <Link to="/order">
                    <button className="btn-checkout" onClick={onClose}>
                      Check out
                    </button>
                  </Link>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
}

export default CartDrawer;
