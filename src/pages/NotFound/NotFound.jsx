import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowLeft,
  faCarSide,
  faScrewdriverWrench,
} from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";

import "./NotFound.css";

const NotFound = () => {
  return (
    <main className="not-found">
      <div className="not-found__grid" aria-hidden="true" />

      <div className="container not-found__container">
        <div className="not-found__content">
          <div className="not-found__icon">
            <FontAwesomeIcon icon={faCarSide} />
          </div>

          <p className="not-found__eyebrow">Error 404</p>

          <h1 className="not-found__title">This road doesn't exist.</h1>

          <p className="not-found__text">
            The page you're looking for may have been moved, removed, or the
            address may have been entered incorrectly.
          </p>

          <div className="not-found__actions">
            <Link
              to="/"
              className="not-found__button not-found__button--primary"
            >
              <FontAwesomeIcon icon={faArrowLeft} />
              Back Home
            </Link>

            <Link
              to="/services"
              className="not-found__button not-found__button--secondary"
            >
              <FontAwesomeIcon icon={faScrewdriverWrench} />
              View Services
            </Link>
          </div>
        </div>

        <div className="not-found__number" aria-hidden="true">
          404
        </div>
      </div>
    </main>
  );
};

export default NotFound;
