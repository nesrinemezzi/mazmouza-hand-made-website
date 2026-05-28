import React from "react";
import { useContext, useState, useEffect } from "react";
import axios from "axios";

import { StoreContext } from "../../context/StoreContext";
import { product_list } from "../../assets/assets";
import { assets } from "../../assets/assets";
import "./CartItem.css";
import backendUrl from "../../../../admin/src/config/api";

function CartItem({ cartKey, productId, extra, qty }) {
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

  const { increaseQty, decreaseQty, removeItem } = useContext(StoreContext);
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
    <div className="cart-item">
      <img
        src={`${backendUrl}/uploads/${product.image}`}
        alt={product.name}
        className="cart-item-image"
      />

      <div className="cart-item-info">
        <div className="top-info">
          <p>{product.name}</p>
          <p>{(Number(price) * Number(qty)).toFixed(3)} DT</p>
        </div>
        {detailLabel && <p>{detailLabel}</p>}
        <div className="quantity">
          <div className="quantity-handler">
            <p className="handle-button" onClick={() => decreaseQty(cartKey)}>
              -
            </p>
            <p>{qty}</p>
            <p className="handle-button" onClick={() => increaseQty(cartKey)}>
              +
            </p>
          </div>
          <img
            src={assets.trash}
            alt=""
            className="trash-icon"
            onClick={() => removeItem(cartKey)}
          />
        </div>
      </div>
    </div>
  );
}

export default CartItem;
