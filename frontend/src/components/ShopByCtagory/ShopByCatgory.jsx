import React, { useEffect, useState } from "react";
import axios from "axios";

import CategoryItem from "../CategoryItem/CategoryItem";
import "./ShopByCatgory.css";
import backendUrl from "../../../../admin/src/config/api";

function ShopByCatgory() {
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);

  const fetchCategories = async () => {
    try {
      const response = await axios.get(`${backendUrl}/api/category`);

      if (response.data.success) {
        setCategories([...response.data.categories].reverse());
      }
    } catch (error) {
      console.log(error);
    }
  };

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
    fetchCategories();
    fetchProducts();
  }, []);

  return (
    <div className="shop-category">
      <h2>Shop By Category</h2>

      <div className="shop-category-display">
        {categories.map((category) => {
          const categoryProducts = products.filter(
            (product) => product.category?._id === category._id,
          );

          const categoryProduct = categoryProducts[categoryProducts.length - 1];

          return (
            <CategoryItem
              key={category._id}
              category={category}
              image={categoryProduct?.image}
            />
          );
        })}
      </div>
    </div>
  );
}

export default ShopByCatgory;
