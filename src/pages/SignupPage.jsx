// Sign Up page, ported from the signup part of legacy/js/auth.js.
// Controlled form: every field lives in one state object.
// FRONTEND-ONLY demo: users are saved in localStorage key "users".
import { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import Captcha from "../components/Captcha.jsx";
import PasswordInput from "../components/PasswordInput.jsx";
import FieldError from "../components/FieldError.jsx";
import useCaptcha from "../hooks/useCaptcha.js";
import { getUsers, saveUsers, findUserByEmail, isValidEmail, isValidPhone } from "../utils/authStorage.js";
import useDocumentTitle from "../hooks/useDocumentTitle.js";

const emptyForm = {
  fullName: "", email: "", phone: "", password: "", confirmPassword: "",
  college: "", course: "", gradYear: "", captchaInput: "", terms: false,
};

export default function SignupPage() {
  useDocumentTitle("Sign Up | Placement Prep Portal"); // same <title> as the old HTML page
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [created, setCreated] = useState(false); // true after success (blocks re-submit)
  const captcha = useCaptcha();
  const navigate = useNavigate();
  const timerRef = useRef(null);

  // Stop the redirect timer if the user leaves early.
  useEffect(() => () => clearTimeout(timerRef.current), []);

  // One handler for all inputs (uses the input's name; checkbox uses "checked").
  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (created) return;

    const fullName = form.fullName.trim();
    const email = form.email.trim();
    const phone = form.phone.trim();
    const college = form.college.trim();
    const course = form.course.trim();
    const newErrors = {};

    // Same rules, order and messages as the old code.
    if (fullName === "") newErrors.fullName = "Please enter your full name.";

    if (!isValidEmail(email)) newErrors.email = "Please enter a valid email address.";
    else if (findUserByEmail(email)) newErrors.email = "An account with this email already exists. Please sign in.";

    if (!isValidPhone(phone)) newErrors.phone = "Please enter a valid 10-digit phone number.";
    if (form.password.length < 6) newErrors.password = "Password must be at least 6 characters.";
    if (form.confirmPassword !== form.password || form.confirmPassword === "") newErrors.confirmPassword = "Passwords do not match.";
    if (college === "") newErrors.college = "Please enter your college.";
    if (course === "") newErrors.course = "Please enter your course.";
    if (form.gradYear === "") newErrors.gradYear = "Please select your graduation year.";

    let isFormValid = Object.keys(newErrors).length === 0;

    if (!form.terms) {
      alert("Please accept the Terms & Conditions to continue.");
      isFormValid = false;
    }

    if (!captcha.matches(form.captchaInput)) {
      newErrors.captchaInput = "Please enter the correct CAPTCHA.";
      captcha.shake();
      isFormValid = false;
    }

    setErrors(newErrors);
    if (!isFormValid) {
      captcha.refresh(); // new code after any failed attempt
      return;
    }

    // Same saved shape as the old site, so old and new accounts mix fine.
    const user = {
      fullName, email, phone,
      password: form.password, // demo only: plain text
      college, course, gradYear: form.gradYear,
    };
    saveUsers(getUsers().concat([user])); // concat = new array with the user added

    setCreated(true);
    timerRef.current = setTimeout(() => navigate("/login"), 1500);
  }

  const inv = (f) => (errors[f] ? "invalid" : "");

  return (
    <main>
      <section className="auth-section">
        <div className="auth-card wide">
          <div className="auth-head">
            <h1>Create Your Account</h1>
            <p>Join Placement Prep Portal and start preparing today.</p>
          </div>

          <p className={"auth-alert" + (created ? " success show" : "")} id="signup-alert">
            {created ? "Account created successfully! Redirecting to Sign In..." : ""}
          </p>

          <form id="signup-form" noValidate onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="fullName">Full Name</label>
              <input type="text" id="fullName" name="fullName" value={form.fullName} onChange={handleChange} className={inv("fullName")} />
              <FieldError id="fullName" message={errors.fullName} />
            </div>

            <div className="auth-two-col">
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input type="email" id="email" name="email" value={form.email} onChange={handleChange} className={inv("email")} />
                <FieldError id="email" message={errors.email} />
              </div>
              <div className="form-group">
                <label htmlFor="phone">Phone Number</label>
                <input type="tel" id="phone" name="phone" placeholder="10-digit number" value={form.phone} onChange={handleChange} className={inv("phone")} />
                <FieldError id="phone" message={errors.phone} />
              </div>
            </div>

            <div className="auth-two-col">
              <div className="form-group password-field">
                <label htmlFor="password">Password</label>
                <PasswordInput id="password" name="password" value={form.password} onChange={handleChange} className={inv("password")} />
                <FieldError id="password" message={errors.password} />
              </div>
              <div className="form-group password-field">
                <label htmlFor="confirmPassword">Confirm Password</label>
                <PasswordInput id="confirmPassword" name="confirmPassword" value={form.confirmPassword} onChange={handleChange} className={inv("confirmPassword")} />
                <FieldError id="confirmPassword" message={errors.confirmPassword} />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="college">College</label>
              <input type="text" id="college" name="college" value={form.college} onChange={handleChange} className={inv("college")} />
              <FieldError id="college" message={errors.college} />
            </div>

            <div className="auth-two-col">
              <div className="form-group">
                <label htmlFor="course">Course</label>
                <input type="text" id="course" name="course" placeholder="e.g. B.Tech CSE" value={form.course} onChange={handleChange} className={inv("course")} />
                <FieldError id="course" message={errors.course} />
              </div>
              <div className="form-group">
                <label htmlFor="gradYear">Graduation Year</label>
                <select id="gradYear" name="gradYear" value={form.gradYear} onChange={handleChange} className={inv("gradYear")}>
                  <option value="">Select year</option>
                  <option value="2026">2026</option>
                  <option value="2027">2027</option>
                  <option value="2028">2028</option>
                  <option value="2029">2029</option>
                </select>
                <FieldError id="gradYear" message={errors.gradYear} />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="captchaInput">Enter CAPTCHA</label>
              <Captcha id="signup-captcha" code={captcha.code} shaking={captcha.shaking} onRefresh={captcha.refresh} />
              <input type="text" id="captchaInput" name="captchaInput" placeholder="Type the code above" value={form.captchaInput} onChange={handleChange} className={inv("captchaInput")} />
              <FieldError id="captchaInput" message={errors.captchaInput} />
            </div>

            <label className="checkbox-row" style={{ marginBottom: "24px" }}>
              <input type="checkbox" id="terms" name="terms" checked={form.terms} onChange={handleChange} />
              <span>I agree to the <Link to="/terms" target="_blank" rel="noopener noreferrer">Terms &amp; Conditions</Link> and <Link to="/privacy" target="_blank" rel="noopener noreferrer">Privacy Policy</Link>.</span>
            </label>

            <button type="submit" className="btn btn-primary btn-block">Create Account</button>
          </form>

          <p className="auth-footer-link">Already have an account? <Link to="/login">Sign In</Link></p>
        </div>
      </section>
    </main>
  );
}
