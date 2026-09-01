import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRight,
  faBatteryFull,
  faCarSide,
  faCircleCheck,
  faGears,
  faMagnifyingGlass,
  faScrewdriverWrench,
  faWrench,
} from "@fortawesome/free-solid-svg-icons";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import { Link } from "react-router-dom";

import business from "../../config/business";
import "./Home.css";

const heroSlides = [
  {
    image:
      "https://images.pexels.com/photos/4315572/pexels-photo-4315572.jpeg?cs=srgb&dl=pexels-shvetsa-4315572.jpg&fm=jpg",
    alt: "Mechanic working under the bonnet of a vehicle",
  },
  {
    image:
      "https://images.pexels.com/photos/8470250/pexels-photo-8470250.jpeg?cs=srgb&dl=pexels-anastasia-shuraeva-8470250.jpg&fm=jpg",
    alt: "Mechanic carrying out engine repairs",
  },
  {
    image:
      "https://images.pexels.com/photos/8478243/pexels-photo-8478243.jpeg?cs=srgb&dl=pexels-19x14-8478243.jpg&fm=jpg",
    alt: "Mechanic carrying out vehicle maintenance",
  },
];

const serviceIcons = [
  faGears,
  faScrewdriverWrench,
  faWrench,
  faMagnifyingGlass,
  faCarSide,
  faBatteryFull,
];

function Home() {
  return (
    <main className="home">
      <section className="home-hero" aria-labelledby="home-hero-title">
        <div className="home-hero__slides" aria-hidden="true">
          {heroSlides.map((slide, index) => (
            <div
              className={`home-hero__slide ${
                index === 0 ? "home-hero__slide--first" : ""
              }`}
              key={slide.image}
            >
              <img
                className="home-hero__image"
                src={slide.image}
                alt=""
                fetchPriority={index === 0 ? "high" : "auto"}
              />
            </div>
          ))}
        </div>

        <div className="home-hero__overlay" />

        <div className="home-hero__content container">
          <div className="home-hero__copy">
            <div className="home-hero__badge">
              <FontAwesomeIcon icon={faScrewdriverWrench} aria-hidden="true" />

              <span>Mobile Mechanic · {business.location.region}</span>
            </div>

            <h1 className="home-hero__title" id="home-hero-title">
              Professional car care.
              <span>Delivered to you.</span>
            </h1>

            <p className="home-hero__description">
              Reliable servicing, diagnostics, repairs and maintenance without
              the hassle of taking your vehicle to a garage. We come to your
              home or workplace.
            </p>

            <div className="home-hero__actions">
              <Link
                className="home-hero__button home-hero__button--primary"
                to="/contact"
              >
                <span>Get a Free Quote</span>

                <FontAwesomeIcon icon={faArrowRight} aria-hidden="true" />
              </Link>

              {business.contact.whatsapp && (
                <a
                  className="home-hero__button home-hero__button--whatsapp"
                  href={business.contact.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                >
                  <FontAwesomeIcon icon={faWhatsapp} aria-hidden="true" />

                  <span>WhatsApp Us</span>
                </a>
              )}
            </div>

            <div className="home-hero__trust">
              <div className="home-hero__trust-item">
                <FontAwesomeIcon icon={faCircleCheck} aria-hidden="true" />

                <span>5-star customer service</span>
              </div>

              <div className="home-hero__trust-item">
                <FontAwesomeIcon icon={faCircleCheck} aria-hidden="true" />

                <span>{business.location.serviceArea}</span>
              </div>
            </div>
          </div>

          <div className="home-hero__offer">
            <span className="home-hero__offer-label">New customer offer</span>

            <strong>{business.offers.newCustomerDiscount}</strong>

            <span>on your first full service</span>
          </div>
        </div>

        <div className="home-hero__scroll">
          <span>Scroll to explore</span>
          <span className="home-hero__scroll-line" />
        </div>
      </section>

      <section className="home-intro">
        <div className="home-intro__inner container">
          <div className="home-intro__heading">
            <span className="home-intro__eyebrow">The Vs4autos difference</span>

            <h2>
              The garage comes
              <span>to you.</span>
            </h2>
          </div>

          <div className="home-intro__content">
            <p>
              Your vehicle deserves professional attention without disrupting
              your day. Vs4autos provides mobile vehicle servicing and repair
              directly where you need it.
            </p>

            <Link className="home-intro__link" to="/services">
              <span>Explore our services</span>

              <FontAwesomeIcon icon={faArrowRight} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="home-services" aria-labelledby="home-services-title">
        <div className="home-services__inner container">
          <div className="home-services__heading">
            <span className="home-services__eyebrow">What we do</span>

            <h2 id="home-services-title">
              Complete vehicle care.
              <span> Wherever you are.</span>
            </h2>

            <p>
              From routine servicing to diagnostics, repairs and maintenance,
              our mobile service is designed around your vehicle and your
              schedule.
            </p>
          </div>

          <div className="home-services__grid">
            {business.services.map((service, index) => (
              <article className="home-services__card" key={service.name}>
                <div className="home-services__card-top">
                  <span className="home-services__number">0{index + 1}</span>

                  <span className="home-services__icon">
                    <FontAwesomeIcon
                      icon={serviceIcons[index]}
                      aria-hidden="true"
                    />
                  </span>
                </div>

                <h3>{service.name}</h3>

                <p>{service.description}</p>

                <Link
                  className="home-services__card-link"
                  to="/services"
                  aria-label={`Learn more about ${service.name}`}
                >
                  <span>Learn more</span>

                  <FontAwesomeIcon icon={faArrowRight} aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="home-benefits">
        <div className="home-benefits__inner container">
          <div className="home-benefits__heading">
            <span className="home-benefits__eyebrow">
              Built around your day
            </span>

            <h2>
              Professional service.
              <span>Less disruption.</span>
            </h2>
          </div>

          <div className="home-benefits__grid">
            {business.benefits.map((benefit, index) => (
              <article className="home-benefits__card" key={benefit}>
                <span className="home-benefits__number">0{index + 1}</span>

                <FontAwesomeIcon
                  className="home-benefits__icon"
                  icon={faCarSide}
                  aria-hidden="true"
                />

                <h3>{benefit}</h3>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="home-quote">
        <div className="home-quote__inner container">
          <div className="home-quote__content">
            <span className="home-quote__eyebrow">
              Free, no-obligation quote
            </span>

            <h2>
              Tell us about
              <span>your vehicle.</span>
            </h2>

            <p>
              Send your vehicle registration and postcode and we'll provide a
              free, no-obligation quote for the work you need.
            </p>
          </div>

          <div className="home-quote__actions">
            <div className="home-quote__offer">
              <span>Full service</span>

              <strong>{business.offers.fullServiceFrom}</strong>

              <small>Starting price</small>
            </div>

            <Link className="home-quote__button" to="/contact">
              <span>Request a Quote</span>

              <FontAwesomeIcon icon={faArrowRight} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Home;
