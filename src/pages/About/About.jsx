import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRight,
  faCarSide,
  faCircleCheck,
  faClock,
  faLocationDot,
  faMagnifyingGlass,
  faQuestion,
  faScrewdriverWrench,
  faShieldHalved,
  faWrench,
} from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";

import business from "../../config/business";
import "./About.css";

const About = () => {
  const [openFaq, setOpenFaq] = useState(null);

  const toggleFaq = (index) => {
    setOpenFaq((current) => (current === index ? null : index));
  };

  const advantages = [
    {
      icon: faLocationDot,
      title: "Mobile Convenience",
      text: "We come to you, helping you avoid the disruption and inconvenience of taking your vehicle to a traditional garage.",
    },
    {
      icon: faScrewdriverWrench,
      title: "Practical Expertise",
      text: "Our approach focuses on accurate diagnosis, practical repairs and getting your vehicle back on the road safely.",
    },
    {
      icon: faClock,
      title: "Efficient Service",
      text: "We aim to keep the process straightforward and efficient, with clear communication throughout the job.",
    },
    {
      icon: faShieldHalved,
      title: "Safety Focused",
      text: "Vehicle safety is central to every inspection, diagnostic check and repair we carry out.",
    },
  ];

  const process = [
    {
      number: "01",
      icon: faMagnifyingGlass,
      title: "Tell Us the Problem",
      text: "Give us some details about your vehicle and the issue you are experiencing.",
    },
    {
      number: "02",
      icon: faCarSide,
      title: "We Come to You",
      text: "Arrange a suitable time and location for your mobile mechanic service.",
    },
    {
      number: "03",
      icon: faWrench,
      title: "We Diagnose & Repair",
      text: "We assess the vehicle and carry out the appropriate service or repair.",
    },
    {
      number: "04",
      icon: faCircleCheck,
      title: "Back on the Road",
      text: "Once the work is complete, we explain what has been done and what to expect next.",
    },
  ];

  const faqs = [
    {
      question: "What does a mobile mechanic do?",
      answer:
        "A mobile mechanic provides vehicle servicing, diagnostics and repair work at a location that is convenient for you, rather than requiring you to take your vehicle to a traditional garage.",
    },
    {
      question: "Where can Vs4autos provide mobile mechanic services?",
      answer: `Vs4autos provides mobile mechanic services across ${business.location.serviceArea || business.location.region}. Contact us with your location and vehicle requirements so we can confirm whether we can attend.`,
    },
    {
      question: "Can you diagnose vehicle problems?",
      answer:
        "Yes. Vehicle diagnostics can help identify faults and provide a clearer understanding of what may need attention before repair work is carried out.",
    },
    {
      question: "Do I need to take my vehicle to a garage?",
      answer:
        "Not necessarily. The purpose of a mobile mechanic service is to bring suitable vehicle services and repairs to you. The exact work that can be completed at your location depends on the vehicle and the nature of the fault.",
    },
    {
      question: "How do I arrange a service?",
      answer:
        "The easiest way is to contact Vs4autos with your vehicle details, location and a description of the problem. We can then discuss the service required and arrange the next steps.",
    },
  ];

  return (
    <main className="about">
      {/* Opening */}
      <section className="about__intro">
        <div className="about__intro-grid" aria-hidden="true" />

        <div className="container about__intro-container">
          <div className="about__intro-content">
            <span className="about__intro-label">About Vs4autos</span>

            <p className="about__eyebrow">
              Mobile vehicle support, wherever you need it
            </p>

            <h1 className="about__intro-title">
              Professional mobile mechanic services without the garage visit.
            </h1>

            <p className="about__intro-text">
              Vs4autos provides convenient mobile vehicle services designed
              around the needs of drivers. Instead of working around a
              traditional garage visit, we bring the service to a location that
              works for you.
            </p>

            <div className="about__intro-actions">
              <Link to="/contact" className="about__button about__button--dark">
                Contact Vs4autos
                <FontAwesomeIcon icon={faArrowRight} />
              </Link>

              <Link
                to="/services"
                className="about__button about__button--outline"
              >
                View Services
              </Link>
            </div>
          </div>

          <div className="about__intro-side">
            <div className="about__intro-card">
              <FontAwesomeIcon icon={faCarSide} />

              <span>Mobile mechanic</span>

              <strong>{business.location.region}</strong>

              <p>
                Convenient vehicle assistance brought directly to your location.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Who We Are */}
      <section className="about__section about__section--light">
        <div className="container">
          <div className="about__split">
            <div className="about__content">
              <p className="about__eyebrow">Who We Are</p>

              <h2 className="about__title">
                Vehicle care built around convenience and trust.
              </h2>

              <p className="about__text">
                Vs4autos is a mobile mechanic service focused on making vehicle
                maintenance, diagnostics and repairs more convenient for
                drivers.
              </p>

              <p className="about__text">
                Rather than making every customer travel to a workshop, our
                mobile approach allows suitable work to be carried out where the
                vehicle is located.
              </p>

              <div className="about__checks">
                <div className="about__check">
                  <FontAwesomeIcon icon={faCircleCheck} />
                  <span>Convenient mobile service</span>
                </div>

                <div className="about__check">
                  <FontAwesomeIcon icon={faCircleCheck} />
                  <span>Clear communication</span>
                </div>

                <div className="about__check">
                  <FontAwesomeIcon icon={faCircleCheck} />
                  <span>Practical vehicle solutions</span>
                </div>
              </div>
            </div>

            <div className="about__visual">
              <img
                src="https://images.pexels.com/photos/8470250/pexels-photo-8470250.jpeg?cs=srgb&dl=pexels-anastasia-shuraeva-8470250.jpg&fm=jpg"
                alt="Mechanic working on a vehicle"
              />

              <div className="about__visual-badge">
                <FontAwesomeIcon icon={faWrench} />
                <span>Mobile vehicle care</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Vs4autos */}
      <section className="about__section about__section--dark">
        <div className="container">
          <div className="about__heading">
            <p className="about__eyebrow">Why Vs4autos</p>

            <h2 className="about__title">
              A simpler way to look after your vehicle.
            </h2>

            <p className="about__heading-text">
              Our mobile-first approach is designed to reduce unnecessary
              disruption while keeping the service straightforward.
            </p>
          </div>

          <div className="about__features">
            {advantages.map((item) => (
              <article className="about__feature" key={item.title}>
                <div className="about__feature-icon">
                  <FontAwesomeIcon icon={item.icon} />
                </div>

                <h3>{item.title}</h3>

                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="about__section about__section--light">
        <div className="container">
          <div className="about__heading">
            <p className="about__eyebrow">How It Works</p>

            <h2 className="about__title">Getting help is straightforward.</h2>

            <p className="about__heading-text">
              From the first message to the completed job, we keep the process
              simple.
            </p>
          </div>

          <div className="about__process">
            {process.map((item) => (
              <article className="about__process-item" key={item.number}>
                <span className="about__process-number">{item.number}</span>

                <div className="about__process-icon">
                  <FontAwesomeIcon icon={item.icon} />
                </div>

                <h3>{item.title}</h3>

                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Service Area */}
      <section className="about__section about__section--dark">
        <div className="container">
          <div className="about__area">
            <div className="about__area-content">
              <p className="about__eyebrow">Service Area</p>

              <h2 className="about__title">
                Mobile mechanic support across {business.location.region}.
              </h2>

              <p className="about__text">
                Our mobile service is designed to bring vehicle assistance
                closer to customers across our service area.
              </p>

              <div className="about__area-location">
                <FontAwesomeIcon icon={faLocationDot} />
                <span>
                  {business.location.serviceArea || business.location.region}
                </span>
              </div>

              <Link
                to="/contact"
                className="about__button about__button--light"
              >
                Check Availability
                <FontAwesomeIcon icon={faArrowRight} />
              </Link>
            </div>

            <div className="about__area-card">
              <FontAwesomeIcon icon={faLocationDot} />

              <span>Mobile coverage</span>

              <strong>{business.location.region}</strong>

              <p>
                Contact us with your location and vehicle requirements to
                discuss your needs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="about__section about__section--light">
        <div className="container">
          <div className="about__heading">
            <p className="about__eyebrow">Frequently Asked Questions</p>

            <h2 className="about__title">
              Questions about our mobile service?
            </h2>
          </div>

          <div className="about__faq">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;

              return (
                <div
                  className={`about__faq-item ${
                    isOpen ? "about__faq-item--open" : ""
                  }`}
                  key={faq.question}
                >
                  <button
                    type="button"
                    className="about__faq-question"
                    onClick={() => toggleFaq(index)}
                    aria-expanded={isOpen}
                  >
                    <span>{faq.question}</span>

                    <span className="about__faq-icon">
                      <FontAwesomeIcon
                        icon={isOpen ? faArrowRight : faQuestion}
                      />
                    </span>
                  </button>

                  {isOpen && (
                    <div className="about__faq-answer">
                      <p>{faq.answer}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="about__cta">
        <div className="container about__cta-container">
          <div>
            <p className="about__eyebrow">Need Vehicle Assistance?</p>

            <h2 className="about__cta-title">
              Let's get your vehicle moving again.
            </h2>

            <p className="about__cta-text">
              Tell us what you need and where your vehicle is located.
            </p>
          </div>

          <Link to="/contact" className="about__button about__button--light">
            Contact Vs4autos
            <FontAwesomeIcon icon={faArrowRight} />
          </Link>
        </div>
      </section>
    </main>
  );
};

export default About;
