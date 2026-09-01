import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCarSide, faChevronRight } from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";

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
          <Link className="navbar__link navbar__link--active" to="/">
            Home
          </Link>

          <Link className="navbar__link" to="/services">
            Services
          </Link>

          <Link className="navbar__link" to="/contact">
            Contact
          </Link>
        </nav>

        <div className="navbar__actions">
          <Link className="navbar__quote" to="/contact">
            <span>Get a Quote</span>

            <FontAwesomeIcon icon={faChevronRight} aria-hidden="true" />
          </Link>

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
