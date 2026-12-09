import { useState } from "react";
import {
  Mail,
  Send,
  MapPin,
  CheckCircle,
  AlertCircle,
} from "lucide-react";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));

    setErrors((previousErrors) => ({
      ...previousErrors,
      [name]: "",
    }));

    setSubmitted(false);
  }

  function validateForm() {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Please enter your name.";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!formData.subject.trim()) {
      newErrors.subject = "Please enter a subject.";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Please enter your message.";
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "Your message must contain at least 10 characters.";
    }

    return newErrors;
  }

  function handleSubmit(event) {
    event.preventDefault();

    const validationErrors = validateForm();

    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      setSubmitted(true);

      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    }
  }

  return (
    <section className="contact-section section-padding" id="contact">
      <div className="section-container">
        <div className="section-heading">
          <span className="section-eyebrow">GET IN TOUCH</span>

          <h2>
            Let's Build Something{" "}
            <span className="text-accent">Meaningful</span>
          </h2>

          <p>
            Have a project idea, a technical question or an opportunity to
            collaborate? I'd be glad to hear from you.
          </p>
        </div>

        <div className="contact-layout">
          <div className="contact-information">
            <span className="contact-small-heading">CONTACT INFORMATION</span>

            <h3>Let's start a conversation.</h3>

            <p>
              I'm interested in software development, learning opportunities and
              collaborating on meaningful technology projects.
            </p>

            <div className="contact-detail">
              <div className="contact-detail-icon">
                <Mail size={20} />
              </div>

              <div>
                <span>Email</span>
                <p>Email address to be added</p>
              </div>
            </div>

            <div className="contact-detail">
              <div className="contact-detail-icon">
                <MapPin size={20} />
              </div>

              <div>
                <span>Location</span>
                <p>Kenya</p>
              </div>
            </div>

            <div className="contact-socials">
              <span>FIND ME ONLINE</span>

              <div className="contact-social-links">
                <a
                  href="https://github.com/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub homepage - replace with your profile"
                >
                  <span>GitHub</span>
                </a>

                <a
                  href="https://www.linkedin.com/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn homepage - replace with your profile"
                >
                  <span>LinkedIn</span>
                </a>
              </div>

              <small>
                Replace these homepage links with your actual profile URLs.
              </small>
            </div>
          </div>

          <div className="contact-form-container">
            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="contact-form-heading">
                <h3>Send a message</h3>
                <p>Fields marked with * are required.</p>
              </div>

              {submitted && (
                <div className="contact-feedback success">
                  <CheckCircle size={19} />
                  <span>
                    Your form is valid. Backend email delivery has not yet been
                    connected.
                  </span>
                </div>
              )}

              {Object.keys(errors).length > 0 && (
                <div className="contact-feedback error">
                  <AlertCircle size={19} />
                  <span>Please correct the highlighted fields.</span>
                </div>
              )}

              <div className="contact-field">
                <label htmlFor="contact-name">Full name *</label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "name-error" : undefined}
                />
                {errors.name && (
                  <small id="name-error" className="field-error">
                    {errors.name}
                  </small>
                )}
              </div>

              <div className="contact-field">
                <label htmlFor="contact-email">Email address *</label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  placeholder="example@email.com"
                  value={formData.email}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "email-error" : undefined}
                />
                {errors.email && (
                  <small id="email-error" className="field-error">
                    {errors.email}
                  </small>
                )}
              </div>

              <div className="contact-field">
                <label htmlFor="contact-subject">Subject *</label>
                <input
                  id="contact-subject"
                  type="text"
                  name="subject"
                  placeholder="What would you like to discuss?"
                  value={formData.subject}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={
                    errors.subject ? "subject-error" : undefined
                  }
                />
                {errors.subject && (
                  <small id="subject-error" className="field-error">
                    {errors.subject}
                  </small>
                )}
              </div>

              <div className="contact-field">
                <label htmlFor="contact-message">Message *</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows="5"
                  placeholder="Write your message here..."
                  value={formData.message}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={
                    errors.message ? "message-error" : undefined
                  }
                />
                {errors.message && (
                  <small id="message-error" className="field-error">
                    {errors.message}
                  </small>
                )}
              </div>

              <button className="contact-submit-button" type="submit">
                Validate Message
                <Send size={17} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
