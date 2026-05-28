import React, { useState, useEffect, useContext } from "react";
import "./Navbar.css";
import { Link, useNavigate } from "react-router-dom";
import { assets } from "../../assets/assets";
import { StoreContext } from "../../context/StoreContext";
import CartDrawer from "../CartDrawer/CartDrawer";
import { NavLink } from "react-router-dom";

function Navbar({ menu, setMenu }) {
  const [scrolled, setScrolled] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isCartOpen ? "hidden" : "auto";
  }, [isCartOpen]);

  const { cartItems } = useContext(StoreContext);
  const totalItems = Object.values(cartItems).reduce(
    (sum, item) => sum + item.qty,
    0,
  );

  return (
    <div className={`navbar ${scrolled ? "scrolled" : "transparent"}`}>
      <div className="navbar-toggle" onClick={() => setIsMenuOpen(true)}>
        ☰
      </div>
      <Link to="/">
        <img src={assets.logo} alt="" className="logo" />
      </Link>
      <ul className="navbar-menu">
        <NavLink
          to="/"
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          Home
        </NavLink>
        <NavLink
          to="/shop"
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          Shop
        </NavLink>
        <NavLink to="/about">About us</NavLink>
      </ul>

      <div
        className={`menu-overlay ${isMenuOpen ? "show" : ""}`}
        onClick={() => setIsMenuOpen(false)}
      ></div>
      <div className={`menu-drawer ${isMenuOpen ? "open" : ""}`}>
        <div className="menu-header">
          <img src={assets.logo} alt="" />
          <span onClick={() => setIsMenuOpen(false)}>✕</span>
        </div>

        <div className="menu-links">
          <NavLink to="/" onClick={() => setIsMenuOpen(false)}>
            Home
          </NavLink>
          <NavLink to="/shop" onClick={() => setIsMenuOpen(false)}>
            Shop
          </NavLink>
          <NavLink to="/about" onClick={() => setIsMenuOpen(false)}>
            About us
          </NavLink>
        </div>
      </div>

      <div className="navbar-right">
        <div
          className="navbar-cart-icon"
          id="cart-icon"
          onClick={() => setIsCartOpen(true)}
        >
          <img src={assets.cart} alt="" />

          {totalItems > 0 && <div className="cart-badge">{totalItems}</div>}
        </div>
        <div className="navbar-profile">
          <img src={assets.user} alt="" />
        </div>
      </div>
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </div>
  );
}

export default Navbar;
