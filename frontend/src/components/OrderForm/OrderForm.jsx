import React from "react";
import { useContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import "./OrderForm.css";
import { StoreContext } from "../../context/StoreContext";
import backendUrl from "../../../../admin/src/config/api";

function OrderForm({ setOrderSuccess }) {
  const navigate = useNavigate();
  const { cartItems, setCartItems, discountApplied, setDiscountApplied } =
    useContext(StoreContext);

  console.log(discountApplied);
  const [formData, setFormData] = useState({
    contact: "",
    firstName: "",
    lastName: "",
    address: "",
    postalCode: "",
    city: "",
    phone: "",
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !formData.contact ||
      !formData.firstName ||
      !formData.lastName ||
      !formData.address ||
      !formData.city ||
      !formData.phone
    ) {
      alert("Please fill all required fields");
      return;
    }

    try {
      const response = await axios.post(`${backendUrl}/api/order`, {
        customer: formData,

        cartItems,

        shippingFee: 8,

        discountApplied: discountApplied,

        orderNotes: "",
      });

      if (response.data.success) {
        setCartItems({});

        setOrderSuccess(true);
        setDiscountApplied(false);
        alert("Order placed successfully");
      }
    } catch (error) {
      console.log(error);

      alert("Failed to place order");
    }
  };

  return (
    <>
      <form className="order-form" onSubmit={handleSubmit}>
        <div className="order-contact">
          <h3>Contact</h3>
          <input
            type="text"
            name="contact"
            placeholder="Email or phone number"
            value={formData.contact}
            onChange={handleChange}
          />
        </div>
        <div className="order-delivery">
          <h3>Delivery</h3>

          <div className="row">
            <input
              type="text"
              name="firstName"
              placeholder="First name"
              value={formData.firstName}
              onChange={handleChange}
            />
            <input
              type="text"
              name="lastName"
              placeholder="Last name"
              value={formData.lastName}
              onChange={handleChange}
            />
          </div>

          <input
            type="text"
            name="address"
            placeholder="Address"
            value={formData.address}
            onChange={handleChange}
          />

          <div className="row">
            <input
              type="text"
              name="postalCode"
              placeholder="Postal code"
              value={formData.postalCode}
              onChange={handleChange}
            />
            <input
              type="text"
              name="city"
              placeholder="City"
              value={formData.city}
              onChange={handleChange}
            />
          </div>

          <input
            type="text"
            name="phone"
            placeholder="Phone"
            value={formData.phone}
            onChange={handleChange}
          />
        </div>
        <div className="order-payment">
          <h3>Payment</h3>

          <input
            type="text"
            value="Cash on delivery"
            disabled
            className="payment-disabled"
          />
        </div>
        <button type="submit" className="order-btn">
          Complete Order
        </button>
      </form>
    </>
  );
}
export default OrderForm;
