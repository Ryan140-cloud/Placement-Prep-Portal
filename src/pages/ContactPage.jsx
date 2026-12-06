// Contact page. Ported from legacy/js/contact.js "the React way":
// inputs are controlled by state instead of reading them with getElementById.
// Validates, saves a backup in localStorage, then emails via Web3Forms.
import { useState, useRef, useEffect } from "react";
import useDocumentTitle from "../hooks/useDocumentTitle.js";

const WEB3FORMS_ACCESS_KEY = "40c7cddc-4ae5-4ce8-8272-d27f49a7db80";
const WEB3FORMS_URL = "https://api.web3forms.com/submit";
const SUCCESS_HIDE_MS = 4000; // how long the success message stays visible

const emptyValues = { name: "", email: "", phone: "", subject: "", message: "" };

// Same rules and messages as the old contact.js. Returns { field: message }.
function validate(values) {
  const errors = {};
  if (values.name.trim() === "") errors.name = "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) errors.email = "Please enter a valid email.";
  if (!/^[0-9]{10}$/.test(values.phone.trim())) errors.phone = "Please enter a valid 10-digit phone number.";
  if (values.subject.trim() === "") errors.subject = "Please enter a subject.";
  if (values.message.trim().length < 10) errors.message = "Message should be at least 10 characters.";
  return errors;
}

export default function ContactPage() {
  useDocumentTitle("Contact Us | Placement Prep Portal"); // same <title> as the old HTML page
  const [values, setValues] = useState(emptyValues);  // what the user typed
  const [errors, setErrors] = useState({});           // error text per field
  const [sending, setSending] = useState(false);      // true while fetch is in flight
  const [status, setStatus] = useState(null);         // { text, isError } or null

  // Timer id for auto-hiding the success message. A ref (not state) because
  // changing it must not re-render. Replaces the old global contactMessageTimer.
  const timerRef = useRef(null);
  // Honeypot checkbox (hidden from people; bots tick it).
  const botcheckRef = useRef(null);
  // Becomes false on unmount so a late fetch result doesn't start a new timer.
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    // Cleanup runs when leaving the page: stop any pending timer.
    return () => {
      mountedRef.current = false;
      clearTimeout(timerRef.current);
    };
  }, []);

  function hideStatus() {
    clearTimeout(timerRef.current);
    setStatus(null);
  }

  // Success messages fade after 4s; error messages stay so they can be read.
  function showStatus(text, isError) {
    if (!mountedRef.current) return;
    clearTimeout(timerRef.current); // clear the old timer first
    setStatus({ text, isError });
    if (!isError) {
      timerRef.current = setTimeout(hideStatus, SUCCESS_HIDE_MS);
    }
  }

  // Typing updates that field's value and clears only that field's error.
  function handleChange(e) {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (sending) return; // ignore double-clicks while a request is running

    const newErrors = validate(values);
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    const name = values.name.trim();
    const email = values.email.trim();
    const phone = values.phone.trim();
    const subject = values.subject.trim();
    const message = values.message.trim();

    // Backup copy first, so the message is kept even if sending fails.
    const allMessages = JSON.parse(localStorage.getItem("contactMessages")) || [];
    allMessages.push({ name, email, phone, subject, message, date: new Date().toLocaleString() });
    localStorage.setItem("contactMessages", JSON.stringify(allMessages));

    if (WEB3FORMS_ACCESS_KEY === "PASTE_MY_KEY_HERE") {
      showStatus("The contact form isn't set up yet (missing Web3Forms access key).", true);
      return;
    }

    setSending(true);
    hideStatus();

    const payload = {
      access_key: WEB3FORMS_ACCESS_KEY,
      name: name,
      email: email,
      phone: phone,
      subject: subject,
      message: message,
      from_name: "Placement Prep Portal",
    };

    // Honeypot: if a bot ticked it, pass it on so Web3Forms rejects it as spam.
    if (botcheckRef.current && botcheckRef.current.checked) {
      payload.botcheck = true;
    }

    // PROMISE DEMO: .then() / .catch() / .finally()
    // fetch() returns a Promise. Each .then() runs when the step
    // before it succeeds, .catch() runs if ANY step fails, and
    // .finally() always runs at the end, success or failure.
    fetch(WEB3FORMS_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
    })
      .then(function (response) {
        // .json() also returns a Promise; the next .then() gets its result.
        return response.json();
      })
      .then(function (result) {
        if (result.success === true) {
          showStatus("Thank you! Your message has been submitted successfully.", false);
          setValues(emptyValues); // same as form.reset() before
        } else {
          // Web3Forms explains what went wrong in result.message.
          const reason = result.message ? " (" + result.message + ")" : "";
          showStatus("Sorry, your message could not be sent" + reason + ". Please try again.", true);
        }
      })
      .catch(function () {
        // fetch() rejects when offline; .json() rejects on a non-JSON reply.
        showStatus("Could not reach the email service. Check your connection and try again.", true);
      })
      .finally(function () {
        if (mountedRef.current) setSending(false); // button goes back to normal
      });
  }

  // Reset button: clear values, errors and the status message.
  function handleReset(e) {
    e.preventDefault(); // we reset via state, not the browser's own reset
    setValues(emptyValues);
    setErrors({});
    hideStatus();
  }

  // Small helper to avoid repeating the same field markup 5 times.
  // Adds the "invalid" / "show" classes the CSS expects when there is an error.
  function renderError(field) {
    return (
      <p className={"error-msg" + (errors[field] ? " show" : "")} id={"contact" + field[0].toUpperCase() + field.slice(1) + "-error"}>
        {errors[field]}
      </p>
    );
  }
  const inputClass = (field) => (errors[field] ? "invalid" : "");

  return (
    <main className="page-offset">
      <section className="section">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Get In Touch</p>
            <h2>Contact Us</h2>
            <p>Have a question about the portal, a resource suggestion, or feedback? Send it over.</p>
          </div>

          <div className="contact-grid">
            <aside className="contact-info-card">
              <h3>Reach Us Directly</h3>
              <div className="contact-info-item">
                <span>Email</span>
                support@placementprep.edu
              </div>
              <div className="contact-info-item">
                <span>Phone</span>
                +91 98765 43210
              </div>
              <div className="contact-info-item">
                <span>Address</span>
                Chitkara University, Rajpura, Punjab
              </div>
              <div className="contact-info-item">
                <span>Hours</span>
                Mon – Sat, 9:00 AM – 6:00 PM
              </div>
            </aside>

            <form id="contact-form" noValidate onSubmit={handleSubmit} onReset={handleReset}>
              {/* Status box: "show" makes it visible, "error" colours it red */}
              <p
                className={"form-success" + (status ? " show" : "") + (status && status.isError ? " error" : "")}
                id="contact-success"
                role="status"
                aria-live="polite"
              >
                {status ? status.text : ""}
              </p>

              {/* Honeypot for Web3Forms spam protection: hidden with CSS,
                  so only bots ever tick it. */}
              <input type="checkbox" name="botcheck" className="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true" ref={botcheckRef} />

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="contactName">Name</label>
                  <input type="text" id="contactName" name="name" value={values.name} onChange={handleChange} className={inputClass("name")} />
                  {renderError("name")}
                </div>
                <div className="form-group">
                  <label htmlFor="contactEmail">Email</label>
                  <input type="email" id="contactEmail" name="email" value={values.email} onChange={handleChange} className={inputClass("email")} />
                  {renderError("email")}
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="contactPhone">Phone</label>
                  <input type="tel" id="contactPhone" name="phone" placeholder="10-digit number" value={values.phone} onChange={handleChange} className={inputClass("phone")} />
                  {renderError("phone")}
                </div>
                <div className="form-group">
                  <label htmlFor="contactSubject">Subject</label>
                  <input type="text" id="contactSubject" name="subject" value={values.subject} onChange={handleChange} className={inputClass("subject")} />
                  {renderError("subject")}
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="contactMessage">Message</label>
                <textarea id="contactMessage" name="message" value={values.message} onChange={handleChange} className={inputClass("message")}></textarea>
                {renderError("message")}
              </div>

              <div className="form-actions">
                <button type="submit" className="btn btn-primary" disabled={sending}>
                  {sending ? "Sending..." : "Submit"}
                </button>
                <button type="reset" className="btn btn-outline">Reset</button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}
