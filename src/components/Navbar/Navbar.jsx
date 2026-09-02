import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCarSide, faChevronRight } from "@fortawesome/free-solid-svg-icons";
import { Link, NavLink } from "react-router-dom";

import business from "../../config/business";
import "./Navbar.css";

function Navbar({ onMenuOpen }) {
  return (
    <header className="navbar">
      <div className="navbar__inner container">
        <Link
          className="navbar__brand"
          to="/"
          aria-label={`${business.name} home`}
        >
          <span className="navbar__brand-icon" aria-hidden="true">
            <FontAwesomeIcon icon={faCarSide} />
          </span>

          <span className="navbar__brand-name">{business.name}</span>
        </Link>

        <nav className="navbar__navigation" aria-label="Main navigation">
          <NavLink className="navbar__link" to="/" end>
            Home
          </NavLink>

          <NavLink className="navbar__link" to="/about">
            About
          </NavLink>

          <NavLink className="navbar__link" to="/services">
            Services
          </NavLink>

          <NavLink className="navbar__link" to="/contact">
            Contact
          </NavLink>
        </nav>

        <div className="navbar__actions">
          <NavLink className="navbar__quote" to="/contact">
            <span>Get a Quote</span>

            <FontAwesomeIcon icon={faChevronRight} aria-hidden="true" />
          </NavLink>

          <button
            className="navbar__menu-button"
            type="button"
            onClick={onMenuOpen}
            aria-label="Open navigation menu"
            aria-controls="mobile-navigation"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
