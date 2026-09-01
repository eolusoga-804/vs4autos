import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRight,
  faBatteryFull,
  faCarBurst,
  faCarSide,
  faCircleCheck,
  faGaugeHigh,
  faLocationDot,
  faMagnifyingGlass,
  faScrewdriverWrench,
  faWrench,
} from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";

import business from "../../config/business";
import "./Services.css";

const serviceDetails = [
  {
    icon: faScrewdriverWrench,
    number: "01",
    title: "Vehicle Servicing",
    description:
      "Professional routine servicing designed to keep your vehicle performing reliably and help identify developing issues before they become expensive repairs.",
  },
  {
    icon: faMagnifyingGlass,
    number: "02",
    title: "Vehicle Diagnostics",
    description:
      "Systematic diagnostic checks to investigate warning lights, performance problems and electronic faults using professional diagnostic equipment.",
  },
  {
    icon: faWrench,
    number: "03",
    title: "Mechanical Repairs",
    description:
      "Practical mobile mechanical repairs for common vehicle faults, helping get you safely back on the road without the need to visit a traditional garage.",
  },
  {
    icon: faBatteryFull,
    number: "04",
    title: "Battery Services",
    description:
      "Battery checks and replacement support for vehicles experiencing starting problems, weak batteries or battery-related electrical issues.",
  },
  {
    icon: faCarBurst,
    number: "05",
    title: "Brake Services",
    description:
      "Brake inspection and repair services focused on maintaining safe braking performance and identifying worn or damaged components.",
  },
  {
    icon: faGaugeHigh,
    number: "06",
    title: "Vehicle Inspection",
    description:
      "Thorough visual and mechanical inspections to help establish the condition of your vehicle and identify areas requiring attention.",
  },
];

const advantages = [
  {
    title: "We Come To You",
    description:
      "Avoid the inconvenience of arranging a garage visit. Our mobile approach brings professional vehicle assistance directly to your location.",
  },
  {
    title: "Professional Approach",
    description:
      "Every job is approached methodically, with attention to accurate diagnosis, safe working practices and quality workmanship.",
  },
  {
    title: "Clear Communication",
    description:
      "We explain the issue, recommended work and available options clearly before proceeding with repairs.",
  },
  {
    title: "Convenient Service",
    description:
      "Home, workplace or another suitable location — mobile servicing is designed around your schedule and circumstances.",
  },
];

function Services() {
  return (
    <main className="services">
      <section className="services__hero">
        <div className="services__hero-inner container">
          <span className="services__eyebrow">
            Professional Mobile Mechanics
          </span>

          <h1 className="services__hero-title">
            Vehicle care,
            <span>where you are.</span>
          </h1>

          <p className="services__hero-description">
            Reliable mobile vehicle servicing, diagnostics and mechanical
            repairs delivered directly to your home, workplace or another
            convenient location.
          </p>

          <div className="services__hero-actions">
            <Link
              className="services__button services__button--primary"
              to="/contact"
            >
              <span>Get a Free Quote</span>

              <FontAwesomeIcon icon={faArrowRight} aria-hidden="true" />
            </Link>

            <a
              className="services__button services__button--outline"
              href={`tel:${business.contact.phone}`}
            >
              Call Vs4autos
            </a>
          </div>

          <div className="services__hero-badge">
            <FontAwesomeIcon icon={faCarSide} aria-hidden="true" />

            <span>Mobile service across {business.location.serviceArea}</span>
          </div>
        </div>
      </section>

      <section className="services__intro">
        <div className="services__intro-inner container">
          <div className="services__section-heading">
            <span className="services__eyebrow">The Mobile Advantage</span>

            <h2>
              Professional help
              <span>without the garage wait.</span>
            </h2>

            <p>
              Vs4autos provides a convenient alternative to the traditional
              garage experience. Instead of arranging transport for your vehicle
              and waiting around for work to be completed, our mobile service
              comes to you.
            </p>
          </div>

          <div className="services__advantages">
            {advantages.map((advantage, index) => (
              <article className="services__advantage" key={advantage.title}>
                <span className="services__advantage-number">0{index + 1}</span>

                <h3>{advantage.title}</h3>

                <p>{advantage.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="services__services">
        <div className="services__services-inner container">
          <div className="services__section-heading services__section-heading--light">
            <span className="services__eyebrow">What We Do</span>

            <h2>
              Complete vehicle
              <span>care on the move.</span>
            </h2>

            <p>
              From routine maintenance to fault diagnosis and mechanical
              repairs, our services are designed to keep your vehicle safe,
              reliable and road-ready.
            </p>
          </div>

          <div className="services__grid">
            {serviceDetails.map((service) => (
              <article className="services__card" key={service.number}>
                <div className="services__card-top">
                  <span className="services__card-number">
                    {service.number}
                  </span>

                  <span className="services__card-icon">
                    <FontAwesomeIcon icon={service.icon} aria-hidden="true" />
                  </span>
                </div>

                <h3>{service.title}</h3>

                <p>{service.description}</p>

                <Link className="services__card-link" to="/contact">
                  Enquire about this service
                  <FontAwesomeIcon icon={faArrowRight} aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="services__diagnostics">
        <div className="services__diagnostics-inner container">
          <div className="services__diagnostics-content">
            <span className="services__eyebrow">
              Diagnosis Before Guesswork
            </span>

            <h2>
              Find the problem.
              <span>Understand the fix.</span>
            </h2>

            <p>
              Warning lights and unusual vehicle behaviour can have several
              possible causes. Proper diagnosis helps establish what is actually
              happening before parts are replaced unnecessarily.
            </p>

            <ul className="services__check-list">
              <li>
                <FontAwesomeIcon icon={faCircleCheck} aria-hidden="true" />
                <span>Warning light investigation</span>
              </li>

              <li>
                <FontAwesomeIcon icon={faCircleCheck} aria-hidden="true" />
                <span>Electronic fault diagnosis</span>
              </li>

              <li>
                <FontAwesomeIcon icon={faCircleCheck} aria-hidden="true" />
                <span>Vehicle performance investigations</span>
              </li>

              <li>
                <FontAwesomeIcon icon={faCircleCheck} aria-hidden="true" />
                <span>Clear explanation of findings</span>
              </li>
            </ul>

            <Link
              className="services__button services__button--primary"
              to="/contact"
            >
              Book a Diagnostic
              <FontAwesomeIcon icon={faArrowRight} aria-hidden="true" />
            </Link>
          </div>

          <div className="services__diagnostics-panel">
            <div className="services__diagnostics-panel-inner">
              <span className="services__diagnostics-icon">
                <FontAwesomeIcon icon={faMagnifyingGlass} aria-hidden="true" />
              </span>

              <span className="services__diagnostics-label">
                PROFESSIONAL DIAGNOSTICS
              </span>

              <strong>
                Diagnose
                <span>with confidence.</span>
              </strong>
            </div>
          </div>
        </div>
      </section>

      <section className="services__area">
        <div className="services__area-inner container">
          <div className="services__area-icon">
            <FontAwesomeIcon icon={faLocationDot} aria-hidden="true" />
          </div>

          <div className="services__area-content">
            <span className="services__eyebrow">Mobile Service Area</span>

            <h2>
              We bring the workshop
              <span>to your location.</span>
            </h2>

            <p>
              Based in {business.location.region}, Vs4autos provides mobile
              vehicle services throughout {business.location.serviceArea}.
            </p>
          </div>

          <Link
            className="services__button services__button--light"
            to="/contact"
          >
            Check Availability
            <FontAwesomeIcon icon={faArrowRight} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="services__cta">
        <div className="services__cta-inner container">
          <span className="services__eyebrow">Need Vehicle Assistance?</span>

          <h2>
            Let's get your vehicle
            <span>back on the road.</span>
          </h2>

          <p>
            Tell us what your vehicle needs and we'll help you understand the
            next step.
          </p>

          <Link
            className="services__button services__button--primary"
            to="/contact"
          >
            Request a Free Quote
            <FontAwesomeIcon icon={faArrowRight} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
}

export default Services;
