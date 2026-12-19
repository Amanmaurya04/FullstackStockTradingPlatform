import { useState, useRef, useEffect } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const NAV_LINKS = [
  { to: "/dashboard", label: "Overview", end: true },
  { to: "/dashboard/watchlist", label: "Watchlist" },
  { to: "/dashboard/positions", label: "Positions" },
  { to: "/dashboard/holdings", label: "Holdings" },
  { to: "/dashboard/orders", label: "Orders" },
  { to: "/dashboard/funds", label: "Funds" },
];

const TopNavbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const active = document.querySelector(".kite-nav-tab.active");
    if (active) active.scrollIntoView({ inline: "center", block: "nearest" });
  }, [pathname]);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const initial = user?.username ? user.username[0].toUpperCase() : "U";

  return (
    <div className="kite-navbar">
      <div className="kite-navbar-left">
        <div className="kite-logo">
          <div className="mark">K</div>
          <span>Kite</span>
        </div>

        <div className="kite-nav-tabs">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                "kite-nav-tab" + (isActive ? " active" : "")
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>
      </div>

      <div className="kite-navbar-right">
        <div className="kite-balance-pill">
          <span className="label">Available Balance</span>
          <span className="value">
            ₹
            {(user?.balance ?? 0).toLocaleString("en-IN", {
              maximumFractionDigits: 2,
            })}
          </span>
        </div>

        <div className="kite-user-menu" ref={menuRef}>
          <button
            className="kite-user-avatar"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {initial}
          </button>

          {menuOpen && (
            <div className="kite-user-dropdown">
              <div className="dropdown-header">
                <div className="username">{user?.username}</div>
                <div className="email">{user?.email}</div>
              </div>
              <button onClick={handleLogout}>Logout</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TopNavbar;
