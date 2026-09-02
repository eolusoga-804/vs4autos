import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRight,
  faChevronDown,
  faEnvelope,
  faLocationDot,
  faPhone,
  faCarSide,
} from "@fortawesome/free-solid-svg-icons";
import {
  faFacebookF,
  faInstagram,
  faWhatsapp,
} from "@fortawesome/free-brands-svg-icons";
import { Link } from "react-router-dom";

import business from "../../config/business";
import "./Footer.css";

function FooterSection({ title, sectionId, openSection, onToggle, children }) {
  const isOpen = openSection === sectionId;

  return (
    <div className={`footer__section ${isOpen ? "footer__section--open" : ""}`}>
      <button
        className="footer__section-button"
        type="button"
        onClick={() => onToggle(sectionId)}
        aria-expanded={isOpen}
        aria-controls={`footer-panel-${sectionId}`}
      >
        <span>{title}</span>

        <FontAwesomeIcon icon={faChevronDown} aria-hidden="true" />
      </button>

      <div className="footer__section-panel" id={`footer-panel-${sectionId}`}>
        <div className="footer__section-content">{children}</div>
      </div>
    </div>
  );
}

function Footer() {
  const [openSection, setOpenSection] = useState(null);

  const currentYear = new Date().getFullYear();

  const handleSectionToggle = (sectionId) => {
    setOpenSection((currentSection) =>
      currentSection === sectionId ? null : sectionId,
    );
  };

  return (
    <footer className="footer">
      <div className="footer__main container">
        <div className="footer__brand-area">
          <Link
            className="footer__brand"
            to="/"
            aria-label={`${business.name} home`}
          >
            <span className="footer__brand-icon">
              <FontAwesomeIcon icon={faCarSide} aria-hidden="true" />
            </span>

            <span className="footer__brand-name">{business.name}</span>
          </Link>

          <p className="footer__description">
            Professional mobile vehicle servicing, diagnostics, repairs and
            maintenance delivered directly to your home or workplace.
          </p>

          <div className="footer__location">
            <FontAwesomeIcon icon={faLocationDot} aria-hidden="true" />

            <span>{business.location.serviceArea}</span>
          </div>
        </div>

        <div className="footer__navigation">
          <FooterSection
            title="Navigation"
            sectionId="navigation"
            openSection={openSection}
            onToggle={handleSectionToggle}
          >
            <nav className="footer__links" aria-label="Footer navigation">
              <Link to="/">Home</Link>
              <Link to="/about">About</Link>
              <Link to="/services">Services</Link>
              <Link to="/contact">Contact</Link>
            </nav>
          </FooterSection>

          <FooterSection
            title="Services"
            sectionId="services"
            openSection={openSection}
            onToggle={handleSectionToggle}
          >
            <nav className="footer__links" aria-label="Footer services">
              {business.services.map((service) => (
                <Link key={service.name} to="/services">
                  {service.name}
                </Link>
              ))}
            </nav>
          </FooterSection>

          <FooterSection
            title="Contact"
            sectionId="contact"
            openSection={openSection}
            onToggle={handleSectionToggle}
          >
            <div className="footer__contact-list">
              {business.contact.phone && (
                <a
                  className="footer__contact-link"
                  href={`tel:${business.contact.phone}`}
                >
                  <FontAwesomeIcon icon={faPhone} aria-hidden="true" />

                  <span>{business.contact.phone}</span>
                </a>
              )}

              {business.contact.email && (
                <a
                  className="footer__contact-link"
                  href={`mailto:${business.contact.email}`}
                >
                  <FontAwesomeIcon icon={faEnvelope} aria-hidden="true" />

                  <span>{business.contact.email}</span>
                </a>
              )}

              <div className="footer__contact-link">
                <FontAwesomeIcon icon={faLocationDot} aria-hidden="true" />

                <span>{business.location.region}, UK</span>
              </div>
            </div>
          </FooterSection>
        </div>

        <div className="footer__cta">
          <span className="footer__cta-label">Ready when you are</span>

          <h2>
            Your vehicle.
            <span>Our expertise.</span>
          </h2>

          <p>
            Get a free, no-obligation quote using your vehicle registration and
            postcode.
          </p>

          <Link className="footer__cta-button" to="/contact">
            <span>Get a Free Quote</span>

            <FontAwesomeIcon icon={faArrowRight} aria-hidden="true" />
          </Link>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="footer__bottom-inner container">
          <p className="footer__copyright">
            © {currentYear} {business.name}. All rights reserved.
          </p>

          <nav
            className="footer__social-links"
            aria-label="Vs4autos social media"
          >
            <a
              className="footer__social-link"
              href={business.social.facebook || "#"}
              target="_blank"
              rel="noreferrer"
              aria-label="Vs4autos on Facebook"
            >
              <FontAwesomeIcon icon={faFacebookF} aria-hidden="true" />
            </a>

            <a
              className="footer__social-link"
              href={business.social.instagram || "#"}
              target="_blank"
              rel="noreferrer"
              aria-label="Vs4autos on Instagram"
            >
              <FontAwesomeIcon icon={faInstagram} aria-hidden="true" />
            </a>

            <a
              className="footer__social-link footer__social-link--whatsapp"
              href={business.social.whatsapp || "#"}
              target="_blank"
              rel="noreferrer"
              aria-label="Contact Vs4autos on WhatsApp"
            >
              <FontAwesomeIcon icon={faWhatsapp} aria-hidden="true" />
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
