import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRight,
  faCar,
  faCheck,
  faEnvelope,
  faLocationDot,
  faPhone,
} from "@fortawesome/free-solid-svg-icons";

import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";

import business from "../../config/business";
import "./Contact.css";

const initialForm = {
  name: "",
  phone: "",
  email: "",
  vehicle: "",
  registration: "",
  service: "",
  location: "",
  preferredDate: "",
  message: "",
};

const serviceOptions = [
  "Vehicle servicing",
  "Vehicle diagnostics",
  "Mechanical repair",
  "Battery service",
  "Brake service",
  "Vehicle inspection",
  "Other",
];

function validateForm(values) {
  const errors = {};

  if (!values.name.trim()) {
    errors.name = "Please enter your name.";
  } else if (values.name.trim().length < 2) {
    errors.name = "Please enter at least 2 characters.";
  }

  if (!values.phone.trim()) {
    errors.phone = "Please enter your phone number.";
  } else if (values.phone.trim().length < 7) {
    errors.phone = "Please enter a valid phone number.";
  }

  if (values.email.trim()) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(values.email.trim())) {
      errors.email = "Please enter a valid email address.";
    }
  }

  if (!values.vehicle.trim()) {
    errors.vehicle = "Please enter your vehicle make and model.";
  }

  if (!values.service) {
    errors.service = "Please select a service.";
  }

  if (!values.location.trim()) {
    errors.location = "Please enter your location.";
  }

  if (!values.message.trim()) {
    errors.message = "Please tell us briefly what your vehicle needs.";
  } else if (values.message.trim().length < 10) {
    errors.message = "Please provide a little more detail.";
  }

  return errors;
}

function buildWhatsAppMessage(values) {
  return [
    `Hello ${business.name},`,
    "",
    "I would like to make a vehicle service enquiry.",
    "",
    `Name: ${values.name.trim()}`,
    `Phone: ${values.phone.trim()}`,
    `Email: ${values.email.trim() || "Not provided"}`,
    `Vehicle: ${values.vehicle.trim()}`,
    `Registration: ${values.registration.trim() || "Not provided"}`,
    `Service required: ${values.service}`,
    `Location: ${values.location.trim()}`,
    `Preferred date: ${values.preferredDate || "Not specified"}`,
    "",
    `Vehicle issue / enquiry:`,
    values.message.trim(),
    "",
    "Please let me know the next available step.",
  ].join("\n");
}

function Contact() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((currentForm) => ({
      ...currentForm,
      [name]: value,
    }));

    setErrors((currentErrors) => {
      if (!currentErrors[name]) {
        return currentErrors;
      }

      const nextErrors = { ...currentErrors };
      delete nextErrors[name];

      return nextErrors;
    });

    setSubmitted(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const validationErrors = validateForm(form);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitted(false);
      return;
    }

    const message = buildWhatsAppMessage(form);

    const whatsappUrl =
      `https://wa.me/${business.contact.whatsapp}` +
      `?text=${encodeURIComponent(message)}`;

    setErrors({});
    setSubmitted(true);

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <main className="contact">
      <section className="contact__hero">
        <div className="contact__hero-inner container">
          <span className="contact__eyebrow">Get In Touch</span>

          <h1 className="contact__hero-title">
            Let's talk about
            <span>your vehicle.</span>
          </h1>

          <p className="contact__hero-description">
            Tell Vs4autos what your vehicle needs and we'll help you determine
            the most appropriate next step.
          </p>

          <div className="contact__hero-badge">
            <FontAwesomeIcon icon={faCar} aria-hidden="true" />

            <span>Mobile vehicle services brought to your location</span>
          </div>
        </div>
      </section>

      <section className="contact__main">
        <div className="contact__main-inner container">
          <div className="contact__information">
            <span className="contact__eyebrow">Contact Vs4autos</span>

            <h2>
              Vehicle help,
              <span>without the hassle.</span>
            </h2>

            <p className="contact__intro">
              Whether you need routine servicing, diagnostics, mechanical
              repairs or simply want to discuss a vehicle problem, send us your
              details and we'll get the conversation started.
            </p>

            <div className="contact__details">
              <a
                className="contact__detail"
                href={`tel:${business.contact.phone}`}
              >
                <span className="contact__detail-icon">
                  <FontAwesomeIcon icon={faPhone} aria-hidden="true" />
                </span>

                <span className="contact__detail-content">
                  <small>Phone</small>
                  <strong>{business.contact.phoneDisplay}</strong>
                </span>
              </a>

              <a
                className="contact__detail"
                href={`mailto:${business.contact.email}`}
              >
                <span className="contact__detail-icon">
                  <FontAwesomeIcon icon={faEnvelope} aria-hidden="true" />
                </span>

                <span className="contact__detail-content">
                  <small>Email</small>
                  <strong>{business.contact.email}</strong>
                </span>
              </a>

              <div className="contact__detail">
                <span className="contact__detail-icon">
                  <FontAwesomeIcon icon={faLocationDot} aria-hidden="true" />
                </span>

                <span className="contact__detail-content">
                  <small>Service Area</small>
                  <strong>{business.location.serviceArea}</strong>
                </span>
              </div>
            </div>

            <a
              className="contact__whatsapp"
              href={`https://wa.me/${business.contact.whatsapp}`}
              target="_blank"
              rel="noreferrer"
            >
              <FontAwesomeIcon icon={faWhatsapp} aria-hidden="true" />

              <span>Message us on WhatsApp</span>

              <FontAwesomeIcon
                className="contact__whatsapp-arrow"
                icon={faArrowRight}
                aria-hidden="true"
              />
            </a>
          </div>

          <div className="contact__form-wrapper">
            <div className="contact__form-header">
              <span className="contact__form-label">Vehicle Enquiry</span>

              <h2>Request a quote</h2>

              <p>
                Complete the form below. Your enquiry will be prepared as a
                detailed WhatsApp message for Vs4autos.
              </p>
            </div>

            <form className="contact__form" onSubmit={handleSubmit} noValidate>
              <div className="contact__form-grid">
                <div
                  className={`contact__field ${
                    errors.name ? "contact__field--error" : ""
                  }`}
                >
                  <label htmlFor="name">
                    Name <span>*</span>
                  </label>

                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    autoComplete="name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "name-error" : undefined}
                  />

                  {errors.name && (
                    <span className="contact__error" id="name-error">
                      {errors.name}
                    </span>
                  )}
                </div>

                <div
                  className={`contact__field ${
                    errors.phone ? "contact__field--error" : ""
                  }`}
                >
                  <label htmlFor="phone">
                    Phone <span>*</span>
                  </label>

                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={handleChange}
                    autoComplete="tel"
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? "phone-error" : undefined}
                  />

                  {errors.phone && (
                    <span className="contact__error" id="phone-error">
                      {errors.phone}
                    </span>
                  )}
                </div>

                <div
                  className={`contact__field ${
                    errors.email ? "contact__field--error" : ""
                  }`}
                >
                  <label htmlFor="email">Email</label>

                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    autoComplete="email"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "email-error" : undefined}
                  />

                  {errors.email && (
                    <span className="contact__error" id="email-error">
                      {errors.email}
                    </span>
                  )}
                </div>

                <div
                  className={`contact__field ${
                    errors.vehicle ? "contact__field--error" : ""
                  }`}
                >
                  <label htmlFor="vehicle">
                    Vehicle <span>*</span>
                  </label>

                  <input
                    id="vehicle"
                    name="vehicle"
                    type="text"
                    value={form.vehicle}
                    onChange={handleChange}
                    placeholder="Make and model"
                    aria-invalid={Boolean(errors.vehicle)}
                    aria-describedby={
                      errors.vehicle ? "vehicle-error" : undefined
                    }
                  />

                  {errors.vehicle && (
                    <span className="contact__error" id="vehicle-error">
                      {errors.vehicle}
                    </span>
                  )}
                </div>

                <div className="contact__field">
                  <label htmlFor="registration">Registration</label>

                  <input
                    id="registration"
                    name="registration"
                    type="text"
                    value={form.registration}
                    onChange={handleChange}
                    autoCapitalize="characters"
                    placeholder="Optional"
                  />
                </div>

                <div
                  className={`contact__field ${
                    errors.service ? "contact__field--error" : ""
                  }`}
                >
                  <label htmlFor="service">
                    Service required <span>*</span>
                  </label>

                  <select
                    id="service"
                    name="service"
                    value={form.service}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.service)}
                    aria-describedby={
                      errors.service ? "service-error" : undefined
                    }
                  >
                    <option value="">Select a service</option>

                    {serviceOptions.map((service) => (
                      <option value={service} key={service}>
                        {service}
                      </option>
                    ))}
                  </select>

                  {errors.service && (
                    <span className="contact__error" id="service-error">
                      {errors.service}
                    </span>
                  )}
                </div>

                <div
                  className={`contact__field ${
                    errors.location ? "contact__field--error" : ""
                  }`}
                >
                  <label htmlFor="location">
                    Location <span>*</span>
                  </label>

                  <input
                    id="location"
                    name="location"
                    type="text"
                    value={form.location}
                    onChange={handleChange}
                    autoComplete="street-address"
                    placeholder="Town / postcode"
                    aria-invalid={Boolean(errors.location)}
                    aria-describedby={
                      errors.location ? "location-error" : undefined
                    }
                  />

                  {errors.location && (
                    <span className="contact__error" id="location-error">
                      {errors.location}
                    </span>
                  )}
                </div>

                <div className="contact__field">
                  <label htmlFor="preferredDate">Preferred date</label>

                  <input
                    id="preferredDate"
                    name="preferredDate"
                    type="date"
                    value={form.preferredDate}
                    onChange={handleChange}
                  />
                </div>

                <div
                  className={`contact__field contact__field--full ${
                    errors.message ? "contact__field--error" : ""
                  }`}
                >
                  <label htmlFor="message">
                    Tell us about the vehicle
                    <span>*</span>
                  </label>

                  <textarea
                    id="message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows="6"
                    placeholder="Describe the issue, warning lights, symptoms or work you require..."
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={
                      errors.message ? "message-error" : undefined
                    }
                  />

                  {errors.message && (
                    <span className="contact__error" id="message-error">
                      {errors.message}
                    </span>
                  )}
                </div>
              </div>

              {submitted && (
                <div className="contact__success" role="status">
                  <FontAwesomeIcon icon={faCheck} aria-hidden="true" />

                  <span>
                    Your enquiry has been prepared. WhatsApp should now open
                    with your detailed message.
                  </span>
                </div>
              )}

              <button className="contact__submit" type="submit">
                <span>Send Enquiry via WhatsApp</span>

                <FontAwesomeIcon icon={faWhatsapp} aria-hidden="true" />
              </button>

              <p className="contact__form-note">
                By submitting this form, your enquiry details are transferred
                into WhatsApp so you can send them directly to Vs4autos.
              </p>
            </form>
          </div>
        </div>
      </section>

      <section className="contact__cta">
        <div className="contact__cta-inner container">
          <span className="contact__eyebrow">Prefer To Call?</span>

          <h2>
            Speak directly with
            <span>Vs4autos.</span>
          </h2>

          <p>
            For urgent vehicle assistance or if you'd rather discuss your
            requirements directly, give us a call.
          </p>

          <a
            className="contact__cta-button"
            href={`tel:${business.contact.phone}`}
          >
            <FontAwesomeIcon icon={faPhone} aria-hidden="true" />

            {business.contact.phoneDisplay}
          </a>
        </div>
      </section>
    </main>
  );
}

export default Contact;
