import React from "react";
import { useState, useEffect } from "react";
import axios from "axios";
import { useSearchParams } from "react-router-dom";

import { product_list } from "../../assets/assets";
import Product from "../Product/Product";
import "./ProductsDisplay.css";
import backendUrl from "../../../../admin/src/config/api";
function ProductsDisplay() {
  const [searchParams] = useSearchParams();
  const [products, setProducts] = useState([]);

  const [categoryFilter, setCategoryFilter] = useState(
    searchParams.get("category") || "all",
  );
  const [stockFilter, setStockFilter] = useState("all");

  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const [categories, setCategories] = useState([]);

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
  const fetchCategories = async () => {
    try {
      const response = await axios.get(`${backendUrl}/api/category`);

      if (response.data.success) {
        setCategories(response.data.categories);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchCategories();
    fetchProducts();
  }, []);

  const filteredProducts = products.filter((item) => {
    const categoryMatch =
      categoryFilter === "all" || item.category?._id === categoryFilter;

    const stockMatch =
      stockFilter === "all" ||
      (stockFilter === "in" && item.available) ||
      (stockFilter === "out" && !item.available);

    return categoryMatch && stockMatch;
  });
  return (
    <div className="products-display">
      <h2>Our Products</h2>
      <div className="manage">
        <div className="filter-trigger" onClick={() => setIsFilterOpen(true)}>
          <span>☰</span>
          <p>Filter</p>
        </div>
        <div className="filters">
          <div className="filter1">
            <p className="filter_title">Category</p>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
            >
              <option value="all">All Categories</option>

              {categories.map((category) => (
                <option key={category._id} value={category._id}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>
          <div className="filter2">
            <p className="filter_title">Availability</p>
            <select onChange={(e) => setStockFilter(e.target.value)}>
              <option value="all">All</option>
              <option value="in">In Stock</option>
              <option value="out">Out of Stock</option>
            </select>
          </div>
        </div>
        <div className="count">
          <p>{filteredProducts.length} items</p>
        </div>
      </div>

      <div
        className={`filter-overlay ${isFilterOpen ? "show" : ""}`}
        onClick={() => setIsFilterOpen(false)}
      ></div>

      <div className={`filter-drawer ${isFilterOpen ? "open" : ""}`}>
        <div className="filter-header">
          <p>Filter</p>
          <span onClick={() => setIsFilterOpen(false)}>✕</span>
        </div>

        <div className="filter-content">
          <div className="filter-block">
            <p className="filter_title">Category</p>
            <select onChange={(e) => setCategoryFilter(e.target.value)}>
              <option value="all">All Categories</option>

              {categories.map((category) => (
                <option key={category._id} value={category._id}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>

          <div className="filter-block">
            <p className="filter_title">Availability</p>
            <select onChange={(e) => setStockFilter(e.target.value)}>
              <option value="all">All</option>
              <option value="in">In Stock</option>
              <option value="out">Out of Stock</option>
            </select>
          </div>
        </div>
      </div>

      <div className="products">
        {filteredProducts.map((item) => (
          <Product key={item._id} product={item} />
        ))}
      </div>
    </div>
  );
}

export default ProductsDisplay;
