import { FaBars, FaSignOutAlt } from "react-icons/fa";

function Navbar() {
  const userName = localStorage.getItem("adminUserName") || "Admin";

  return (
    <div className="navbar bg-base-100 border-b border-base-300 px-6">
      <div className="flex-none lg:hidden">
        <label htmlFor="admin-drawer" className="btn btn-square btn-ghost">
          <FaBars size={18} />
        </label>
      </div>

      <div className="flex-1">
        <h1 className="text-xl font-bold">Admin panel</h1>
      </div>

      <div className="dropdown dropdown-end">
        <div
          tabIndex={0}
          role="button"
          className="avatar placeholder cursor-pointer"
        >
          <div className="bg-info text-info-content rounded-full w-10 flex items-center justify-center">
            <span className="text-sm font-bold">
              {userName.charAt(0).toUpperCase()}
            </span>
          </div>
        </div>

        <ul
          tabIndex={0}
          className="dropdown-content menu bg-base-100 rounded-box z-[1] w-52 p-2 shadow"
        >
          <li className="px-3 py-2 font-medium">Hi {userName}</li>
          <div className="divider my-1"></div>
          <li>
            <button
              onClick={() => {
                localStorage.removeItem("adminToken");

                localStorage.removeItem("adminUserName");

                window.location.href = "/";
              }}
            >
              <FaSignOutAlt />
              Logout
            </button>
          </li>
        </ul>
      </div>
    </div>
  );
}

export default Navbar;
