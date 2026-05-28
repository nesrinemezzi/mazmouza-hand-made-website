import React from "react";
import "./Footer.css";
import { Link } from "react-router-dom";
import { assets } from "../../assets/assets";

function Footer() {
  return (
    <div className="footer" id="footer">
      <div className="footer-content">
        <div className="footer-content-top">
          <Link to="/">
            <img src={assets.footer_logo} alt="" className="footer-logo" />
          </Link>

          <ul className="footer-menu">
            <Link className="menu_item" to="/">
              Home
            </Link>
            <Link className="menu_item" to="/shop">
              Shop
            </Link>
            <Link className="menu_item" to="/">
              About us
            </Link>
          </ul>

          <div className="footer-right">
            <a
              href="https://www.instagram.com/mazm.ouza/"
              target="_blank"
              rel="noopener noreferrer"
              className="instagram-icon"
            >
              <img src={assets.instagram} alt="Instagram" />
            </a>
            <a
              href="www.tiktok.com/@maz.mouza?_r=1&_t=ZS-94ibBZnJeGy"
              target="_blank"
              rel="noopener noreferrer"
              className="tiktok-icon"
            >
              <img src={assets.tiktok} alt="TikTok" />
            </a>
          </div>
        </div>
        <hr className="footer-divider" />
        <div className="footer-content-bottom">
          <p>Copyright © 2026 - Mazmouza Hand Made</p>
        </div>
      </div>
    </div>
  );
}

export default Footer;
