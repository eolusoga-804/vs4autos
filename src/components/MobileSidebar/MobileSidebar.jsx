import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCarSide,
  faPhone,
  faRightLong,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import { Link } from "react-router-dom";

import business from "../../config/business";
import "./MobileSidebar.css";

function MobileSidebar({ isOpen, onClose }) {
  const handleNavigation = () => {
    onClose();
  };

  return (
    <div
      className={`mobile-sidebar ${isOpen ? "mobile-sidebar--open" : ""}`}
      aria-hidden={!isOpen}
    >
      <button
        className="mobile-sidebar__backdrop"
        type="button"
        onClick={onClose}
        aria-label="Close navigation menu"
        tabIndex={isOpen ? 0 : -1}
      />

      <aside
        id="mobile-navigation"
        className="mobile-sidebar__panel"
        aria-label="Mobile navigation"
        aria-modal="true"
        role="dialog"
      >
        <div className="mobile-sidebar__header">
          <Link
            className="mobile-sidebar__brand"
            to="/"
            onClick={handleNavigation}
          >
            <span className="mobile-sidebar__brand-icon">
              <FontAwesomeIcon icon={faCarSide} />
            </span>

            <span>{business.name}</span>
          </Link>

          <button
            className="mobile-sidebar__close"
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
          >
            <FontAwesomeIcon icon={faXmark} />
          </button>
        </div>

        <nav
          className="mobile-sidebar__navigation"
          aria-label="Mobile navigation links"
        >
          <Link
            className="mobile-sidebar__link"
            to="/"
            onClick={handleNavigation}
          >
            <span>Home</span>
            <FontAwesomeIcon icon={faRightLong} />
          </Link>

          <Link
            className="mobile-sidebar__link"
            to="/about"
            onClick={handleNavigation}
          >
            <span>About</span>
            <FontAwesomeIcon icon={faRightLong} />
          </Link>

          <Link
            className="mobile-sidebar__link"
            to="/services"
            onClick={handleNavigation}
          >
            <span>Services</span>
            <FontAwesomeIcon icon={faRightLong} />
          </Link>

          <Link
            className="mobile-sidebar__link"
            to="/contact"
            onClick={handleNavigation}
          >
            <span>Contact</span>
            <FontAwesomeIcon icon={faRightLong} />
          </Link>
        </nav>

        <div className="mobile-sidebar__contact">
          <span className="mobile-sidebar__contact-label">
            Need assistance?
          </span>

          <div className="mobile-sidebar__contact-actions">
            {business.contact.phone && (
              <a
                className="mobile-sidebar__action"
                href={`tel:${business.contact.phone}`}
              >
                <FontAwesomeIcon icon={faPhone} />
                <span>Call Us</span>
              </a>
            )}

            {business.contact.whatsapp && (
              <a
                className="mobile-sidebar__action mobile-sidebar__action--whatsapp"
                href={business.contact.whatsapp}
                target="_blank"
                rel="noreferrer"
              >
                <FontAwesomeIcon icon={faWhatsapp} />
                <span>WhatsApp</span>
              </a>
            )}
          </div>
        </div>
      </aside>
    </div>
  );
}

export default MobileSidebar;
