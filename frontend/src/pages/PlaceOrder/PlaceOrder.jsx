import React, { useState } from "react";
import "./PlaceOrder.css";
import OrderForm from "../../components/OrderForm/OrderForm";
import OrderSummary from "../../components/OrderSummary/OrderSummary";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

function PlaceOrder() {
  const [orderSuccess, setOrderSuccess] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (orderSuccess) {
      setTimeout(() => {
        navigate("/");
      }, 500);
    }
  }, [orderSuccess]);

  if (orderSuccess) {
    return (
      <div className="order-success">
        <h2>Order placed successfully</h2>
        <p>Thank you for your purchase</p>
        <p>Redirecting to home...</p>
      </div>
    );
  }

  return (
    <div className="place-order">
      <OrderSummary />
      <OrderForm setOrderSuccess={setOrderSuccess} />
    </div>
  );
}

export default PlaceOrder;
