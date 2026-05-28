import React from "react";
import "./CategoryItem.css";
import { useNavigate } from "react-router-dom";

import backendUrl from "../../../../admin/src/config/api";

function CategoryItem({ category, image }) {
  const navigate = useNavigate();

  return (
    <div
      className="category_item"
      onClick={() => navigate(`/shop?category=${category._id}`)}
    >
      <img
        className="category_img"
        src={`${backendUrl}/uploads/${image}`}
        alt={category.name}
      />

      <p className="category_name">{category.name}</p>
    </div>
  );
}

export default CategoryItem;
