import React from "react";
import { BestSeller_list } from "../../assets/assets";
import { useState, useEffect } from "react";
import axios from "axios";

import Product from "../Product/Product";
import "./BestSeller.css";
import backendUrl from "../../../../admin/src/config/api";

function BestSeller() {
  const [bestSellerList, setBestSellerList] = useState([]);

  const fetchBestSeller = async () => {
    try {
      const response = await axios.get(`${backendUrl}/api/bestSeller`);
      if (response.data.success) {
        setBestSellerList(response.data.bestSeller.products);
      }
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    fetchBestSeller();
  }, []);

  return (
    <div className="best_seller">
      <h2>Our Best Sellers</h2>
      <div className="best-seller-display">
        {bestSellerList.map((item) => (
          <Product key={item._id} product={item} />
        ))}
      </div>
    </div>
  );
}

export default BestSeller;
