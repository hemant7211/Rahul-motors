
import "./Navbar.css";
import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navigate = useNavigate();
  const { cartCount } = useCart();
  const { isLoggedIn, logout } = useAuth();

  // Close mobile menu
  const closeMenu = () => {
    setIsOpen(false);
  };

  // Logout function
  const handleLogout = () => {
    logout();
    closeMenu();
    navigate("/login");
  };

  return (
    <nav>
      {/* Brand Logo */}
      <div className="brand">
        <img src="/logo.webp" alt="Rahul Motors Logo" />
      </div>

      {/* Navigation Links */}
      <ul className={isOpen ? "nav-links active" : "nav-links"}>
        <li>
          <NavLink to="/" end onClick={closeMenu}>
            HOME
          </NavLink>
        </li>

        <li>
          <NavLink to="/services" onClick={closeMenu}>
            SERVICES
          </NavLink>
        </li>

        <li>
          <NavLink to="/washing" onClick={closeMenu}>
            DETAILING CARS
          </NavLink>
        </li>

        <li>
          <NavLink to="/spare-parts" onClick={closeMenu}>
            SPARE PARTS
          </NavLink>
        </li>

        <li>
          <NavLink to="/rental-cars" onClick={closeMenu}>
            RENT CARS
          </NavLink>
        </li>

        <li>
          <NavLink to="/used-cars" onClick={closeMenu}>
            USED CARS
          </NavLink>
        </li>

        <li>
          <NavLink to="/modification" onClick={closeMenu}>
            MODIFICATION
          </NavLink>
        </li>

        {/* Mobile Login / Logout */}
        <li className="mobile-auth">
          {isLoggedIn ? (
            <button
              type="button"
              className="login-btn"
              onClick={handleLogout}
            >
              Logout
            </button>
          ) : (
            <NavLink
              to="/login"
              className="login-btn"
              onClick={closeMenu}
            >
              Login
            </NavLink>
          )}
        </li>
      </ul>

      {/* Cart */}
      <NavLink
        to="/cart"
        className="navbar-cart"
        onClick={closeMenu}
        aria-label={`Shopping cart, ${cartCount} items`}
      >
        <span className="navbar-cart-icon">🛒</span>
        <span>Cart</span>

        {cartCount > 0 && (
          <span className="navbar-cart-count">
            {cartCount}
          </span>
        )}
      </NavLink>

      {/* Desktop Login / Logout */}
      <div className="desktop-auth">
        {isLoggedIn ? (
          <button
            type="button"
            className="login-btn"
            onClick={handleLogout}
          >
            Logout
          </button>
        ) : (
          <NavLink to="/login" className="login-btn">
            Login
          </NavLink>
        )}
      </div>

      {/* Mobile Menu Button */}
      <button
        type="button"
        className="menu-toggle"
        onClick={() => setIsOpen((previous) => !previous)}
        aria-label={isOpen ? "Close menu" : "Open menu"}
        aria-expanded={isOpen}
      >
        {isOpen ? "✕" : "☰"}
      </button>
    </nav>
  );
}

export default Navbar;
