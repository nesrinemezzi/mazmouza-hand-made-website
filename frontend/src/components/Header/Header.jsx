import React from "react";
import "./Header.css";
import { assets } from "../../assets/assets";
import { Link } from "react-router-dom";
import { useState } from "react";
import { NavLink } from "react-router-dom";

function Header() {
  return (
    <div className="header">
      <div className="header-content">
        <img className="header-log" src={assets.logo_header} alt="" />
        <div className="header-text">
          <p>Mazmouza is where handmade meets heart.</p>
          <p>
            Each piece is crafted with love, made to carry your everyday
            essentials beautifully.
          </p>
          <p>Simple, thoughtful, and uniquely yours.</p>
        </div>
        <Link to="/shop" className="header-btn">
          Shop now
        </Link>
      </div>
    </div>
  );
}

export default Header;
