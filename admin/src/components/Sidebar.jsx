import { NavLink } from "react-router-dom";
import logo from "../assets/logo1.png";

import {
  FaBox,
  FaClipboardList,
  FaPlus,
  FaTags,
  FaHome,
  FaWallet,
} from "react-icons/fa";

function Sidebar() {
  return (
    <div className="drawer-side z-50">
      <label htmlFor="admin-drawer" className="drawer-overlay"></label>

      <aside className="w-64 min-h-full bg-base-100 border-r border-base-300">
        <div className="p-6 border-b border-base-300">
          <img src={logo} alt="Brand Logo" className="w-45  object-contain" />
        </div>

        <ul className="menu p-4 space-y-2 text-base-content">
          <li>
            <NavLink to="/">
              <FaHome />
              Dashboard
            </NavLink>
          </li>

          <li>
            <NavLink to="/products">
              <FaBox />
              Products
            </NavLink>
          </li>
          <li>
            <NavLink to="/categories">
              <FaTags />
              Categories
            </NavLink>
          </li>

          <li>
            <NavLink to="/orders">
              <FaClipboardList />
              Orders
            </NavLink>
          </li>
          <li>
            <NavLink to="/expenses">
              <FaWallet />
              Expenses
            </NavLink>
          </li>
        </ul>
      </aside>
    </div>
  );
}

export default Sidebar;
