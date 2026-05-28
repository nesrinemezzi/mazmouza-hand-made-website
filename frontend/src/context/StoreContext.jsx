import React from "react";
import { createContext, useState, useEffect } from "react";
import axios from "axios";
import backendUrl from "../../../admin/src/config/api";

export const StoreContext = createContext(null);

const StoreContextProvider = (props) => {
  const [cartItems, setCartItems] = useState({});

  const [discountApplied, setDiscountApplied] = useState(false);

  const [settings, setSettings] = useState(null);
  const fetchSettings = async () => {
    try {
      const response = await axios.get(`${backendUrl}/api/settings`);

      if (response.data.success) {
        setSettings(response.data.settings);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    setDiscountApplied(false);
    fetchSettings();
  }, [cartItems]);

  const generateKey = (itemId, options = {}) => {
    if (options.size) {
      return `${itemId}-${options.size}`;
    }

    if (options.dimensions) {
      const { width, height } = options.dimensions;
      return `${itemId}-${width}x${height}`;
    }

    return itemId;
  };

  const addToCart = (itemId, options = {}) => {
    const key = generateKey(itemId, options);

    setCartItems((prev) => ({
      ...prev,
      [key]: {
        ...options,
        qty: (prev[key]?.qty || 0) + 1,
      },
    }));
  };

  const removeFromCart = (itemId, options = {}) => {
    const key = generateKey(itemId, options);

    setCartItems((prev) => {
      if (!prev[key]) return prev;

      const updated = { ...prev };

      if (updated[key].qty === 1) {
        delete updated[key];
      } else {
        updated[key].qty -= 1;
      }

      return updated;
    });
  };

  const increaseQty = (key) => {
    setCartItems((prev) => ({
      ...prev,
      [key]: {
        ...prev[key],
        qty: prev[key].qty + 1,
      },
    }));
  };

  const decreaseQty = (key) => {
    setCartItems((prev) => {
      const current = prev[key];

      if (current.qty <= 1) {
        const updated = { ...prev };
        delete updated[key]; // remove item
        return updated;
      }

      return {
        ...prev,
        [key]: {
          ...current,
          qty: current.qty - 1,
        },
      };
    });
  };

  const removeItem = (key) => {
    setCartItems((prev) => {
      const updated = { ...prev };
      delete updated[key];
      return updated;
    });
  };
  const getCartTotal = () => {
    let total = 0;

    Object.entries(cartItems).forEach(([key, value]) => {
      if (!value || value.qty <= 0) return;

      const [productId, extra] = key.split("-");

      const product = product_list.find(
        (item) => item._id.toString() === productId,
      );

      if (!product) return;

      let price = product.price;

      if (product.type === "multi_size") {
        const selectedSize = product.sizes.find((s) => s.label === extra);
        price = selectedSize?.price || 0;
      }

      total += price * value.qty;
    });

    return total;
  };

  const contextValue = {
    cartItems,
    addToCart,
    removeFromCart,
    increaseQty,
    decreaseQty,
    removeItem,
    getCartTotal,
    discountApplied,
    setDiscountApplied,
    setCartItems,
    settings,
  };

  return (
    <StoreContext.Provider value={contextValue}>
      {props.children}
    </StoreContext.Provider>
  );
};

export default StoreContextProvider;
