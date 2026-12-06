// Login page, ported from the sign-in part of legacy/js/auth.js.
// On success it saves the session through AuthContext, so the navbar
// switches to Dashboard/Logout instantly (no page refresh).
import { useState, useRef, useEffect } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import Captcha from "../components/Captcha.jsx";
import PasswordInput from "../components/PasswordInput.jsx";
import FieldError from "../components/FieldError.jsx";
import useCaptcha from "../hooks/useCaptcha.js";
import { useAuth } from "../context/AuthContext.jsx";
import { findUserByEmail, isValidEmail, getRememberedEmail } from "../utils/authStorage.js";
import useDocumentTitle from "../hooks/useDocumentTitle.js";

export default function LoginPage() {
  useDocumentTitle("Sign In | Placement Prep Portal"); // same <title> as the old HTML page
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const captcha = useCaptcha();

  // Prefill the email if "Remember Me" was ticked last time.
  const [form, setForm] = useState(() => {
    const remembered = getRememberedEmail();
    return { email: remembered, password: "", captchaInput: "", rememberMe: remembered !== "" };
  });
  const [errors, setErrors] = useState({});
  const [alertBox, setAlertBox] = useState(null); // { text, type: "success" | "error" }
  const [success, setSuccess] = useState(false);  // true during the 1.2s "Login successful!" pause
  const timerRef = useRef(null);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (success) return;

    const email = form.email.trim();
    const newErrors = {};
    setAlertBox(null);

    if (!isValidEmail(email)) newErrors.email = "Please enter a valid email.";
    if (form.password === "") newErrors.password = "Please enter your password.";
    if (!captcha.matches(form.captchaInput)) {
      newErrors.captchaInput = "Please enter the correct CAPTCHA.";
      captcha.shake();
    }

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) {
      captcha.refresh();
      return;
    }

    const savedUser = findUserByEmail(email);

    if (savedUser && savedUser.password === form.password) {
      // Session copy of the profile: the password is never included.
      const session = {
        fullName: savedUser.fullName,
        email: savedUser.email,
        college: savedUser.college,
        course: savedUser.course,
        gradYear: savedUser.gradYear,
        githubUsername: savedUser.githubUsername || "",
        loggedInAt: new Date().toISOString(),
      };
      setSuccess(true);
      login(session); // saves to localStorage + updates shared state

      if (form.rememberMe) {
        localStorage.setItem("rememberMe", JSON.stringify({ email: savedUser.email }));
      } else {
        localStorage.removeItem("rememberMe");
      }

      setAlertBox({ text: "Login successful!", type: "success" });
      timerRef.current = setTimeout(() => navigate("/dashboard"), 1200);
    } else {
      setAlertBox({ text: "Invalid email or password.", type: "error" });
      captcha.refresh();
    }
  }

  // Already signed in? Skip the login page (but not during the success pause).
  if (user && !success) return <Navigate to="/dashboard" replace />;

  const inv = (f) => (errors[f] ? "invalid" : "");

  return (
    <main>
      <section className="auth-section">
        <div className="auth-card">
          <div className="auth-head">
            <h1>Welcome Back</h1>
            <p>Sign in to continue your placement preparation.</p>
          </div>

          <p className={"auth-alert" + (alertBox ? " " + alertBox.type + " show" : "")} id="login-alert">
            {alertBox ? alertBox.text : ""}
          </p>

          <form id="login-form" noValidate onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="loginEmail">Email</label>
              <input type="email" id="loginEmail" name="email" value={form.email} onChange={handleChange} className={inv("email")} />
              <FieldError id="loginEmail" message={errors.email} />
            </div>

            <div className="form-group password-field">
              <label htmlFor="loginPassword">Password</label>
              <PasswordInput id="loginPassword" name="password" value={form.password} onChange={handleChange} className={inv("password")} />
              <FieldError id="loginPassword" message={errors.password} />
            </div>

            <div className="form-group">
              <label htmlFor="loginCaptchaInput">Enter CAPTCHA</label>
              <Captcha id="login-captcha" code={captcha.code} shaking={captcha.shaking} onRefresh={captcha.refresh} />
              <input type="text" id="loginCaptchaInput" name="captchaInput" placeholder="Type the code above" value={form.captchaInput} onChange={handleChange} className={inv("captchaInput")} />
              <FieldError id="loginCaptchaInput" message={errors.captchaInput} />
            </div>

            <label className="checkbox-row" style={{ marginBottom: "24px" }}>
              <input type="checkbox" id="rememberMe" name="rememberMe" checked={form.rememberMe} onChange={handleChange} />
              Remember Me
            </label>

            <button type="submit" className="btn btn-primary btn-block">Sign In</button>
          </form>

          <p className="auth-footer-link">Don't have an account? <Link to="/signup">Sign Up</Link></p>
        </div>
      </section>
    </main>
  );
}
