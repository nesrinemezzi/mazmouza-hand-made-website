import React from "react";
import { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { useParams } from "react-router-dom";

import { assets } from "../../assets/assets";
import "./OneProductDisplay.css";
import { product_list } from "../../assets/assets";
import ProductDetails from "../../components/ProductDetails/ProductDetails";
import AlsoLike from "../../components/AlsoLike/AlsoLike";
import backendUrl from "../../../../admin/src/config/api";

function OneProductDisplay() {
  const { id } = useParams();
  const [products, setProducts] = useState([]);
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchProducts = async () => {
    try {
      const response = await axios.get(`${backendUrl}/api/product`);
      if (response.data.success) {
        setProducts(response.data.products);
        const foundProduct = response.data.products.find(
          (item) => item._id === id,
        );

        setProduct(foundProduct);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchProducts();
  }, [id]);

  if (loading) return <p>Loading...</p>;

  if (!product) return <p>Product not found</p>;

  const availableProducts = products.filter(
    (p) => p.available === true && p._id !== product._id,
  );

  const sameCategory = products.filter(
    (p) => p.category?._id === product.category?._id,
  );

  const otherProducts = products.filter(
    (p) => p.category?._id !== product.category?._id,
  );

  const recommendedProducts = [...sameCategory, ...otherProducts].slice(0, 4);

  return (
    <div className="one-product-display">
      <Link className="back" to="/shop">
        <img src={assets.back} alt="" className="back-arrow" />
        <p>Shop</p>
      </Link>
      <ProductDetails product={product} />
      <AlsoLike products={recommendedProducts} />
    </div>
  );
}

export default OneProductDisplay;
