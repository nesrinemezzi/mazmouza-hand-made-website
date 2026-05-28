import React, { useState, useContext, useEffect } from "react";
import axios from "axios";

import { StoreContext } from "../../context/StoreContext";
import {
  product_list,
  discount_percent,
  shipping_fees,
} from "../../assets/assets";
import "./OrderSummary.css";
import backendUrl from "../../../../admin/src/config/api";

function OrderSummary() {
  const { cartItems, discountApplied, settings } = useContext(StoreContext);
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

  const [isOpen, setIsOpen] = useState(false);

  const totalItems = Object.values(cartItems).reduce(
    (sum, item) => sum + item.qty,
    0,
  );

  const totalAmount = Object.entries(cartItems).reduce(
    (total, [key, value]) => {
      if (!value || value.qty <= 0) return total;

      const [productId, extra] = key.split("-");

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

  const finalTotal = discountApplied
    ? totalAmount - totalAmount * (Number(settings?.discountPercent) / 100)
    : totalAmount;

  return (
    <div className="order-summary">
      <div className="summary-toggle" onClick={() => setIsOpen(!isOpen)}>
        <div className="summary-left">
          <p>Order Summary</p>
          <span>{isOpen ? "▲" : "▼"}</span>
        </div>

        <div className="summary-total">
          {(finalTotal + Number(settings?.shippingFee)).toFixed(3)} DT
        </div>
      </div>

      <div className={`summary-content ${isOpen ? "open" : ""}`}>
        {Object.entries(cartItems).map(([key, value]) => {
          if (!value || value.qty <= 0) return null;

          const [productId, extra] = key.split("-");

          const product = products.find((item) => item._id === productId);

          if (!product) return null;

          let detailLabel = "";
          let price = 0;

          if (product.type === "multi_size") {
            const selectedSize = product.sizes.find((s) => s.label === extra);
            price = selectedSize ? selectedSize.price : 0;
            detailLabel = `Size: ${extra}`;
          } else if (product.type === "custom_size") {
            price = product.price;
            detailLabel = `Dimensions: ${extra}`;
          } else {
            price = product.price;
          }

          return (
            <div className="cart-summary-item" key={key}>
              <div className="cart-summary-item-image-box">
                <img
                  src={`${backendUrl}/uploads/${product.image}`}
                  alt={product.name}
                  className="cart-summary-item-image"
                />
                <p className="cart-summary-qty">{value.qty}</p>
              </div>

              <div className="cart-summary-item-info">
                <div className="cart-summary-top-info">
                  <p>{product.name}</p>
                  <p>{(price * value.qty).toFixed(3)} DT</p>
                </div>
                {detailLabel && <p>{detailLabel}</p>}
              </div>
            </div>
          );
        })}

        <div className="cart-summary-bottom">
          <div className="subtotal">
            <p>
              Subtotal . {totalItems} {totalItems > 1 ? "items" : "item"}
            </p>
            <p>{finalTotal.toFixed(3)} DT</p>
          </div>

          <div className="shipping">
            <p>Shipping</p>
            <p>{Number(settings?.shippingFee).toFixed(3)} DT</p>
          </div>

          <div className="total">
            <p>Total</p>
            <p>{(finalTotal + Number(settings?.shippingFee)).toFixed(3)} DT</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default OrderSummary;
