
import { useState } from "react";
import "./Auth.css";
import { registerUser, loginUser } from "./authService";
import authTranslations from "./authTranslations";

export default function Auth({
  onLogin,
  language,
  setLanguage,
  languages
}) {
  const text = authTranslations[language] || authTranslations.en;

  const [page, setPage] = useState("login");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  const validEmail = (value) =>
    /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(
      value.trim()
    );

  const handleRegister = async (event) => {
    event.preventDefault();
    setError("");

    if (
      !name.trim() ||
      !email.trim() ||
      !mobile.trim() ||
      !password ||
      !confirmPassword
    ) {
      setError(text.required);
      return;
    }

    if (!validEmail(email)) {
      setError(text.invalidEmail);
      return;
    }

    if (!/^\d{10}$/.test(mobile)) {
      setError(text.invalidMobile);
      return;
    }

    if (password.length < 8) {
      setError(text.shortPassword);
      return;
    }

    if (password !== confirmPassword) {
      setError(text.mismatch);
      return;
    }

    try {
      setLoading(true);

      await registerUser({
        full_name: name.trim(),
        email: email.trim().toLowerCase(),
        mobile: mobile.trim(),
        password
      });

      setError(text.success);
      setPage("login");

      setPassword("");
      setConfirmPassword("");
      setShowPassword(false);
      setShowConfirm(false);
    } catch (err) {
      setError(err.message || "Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async (event) => {
    event.preventDefault();
    setError("");

    if (!email.trim() || !password) {
      setError(text.required);
      return;
    }

    if (!validEmail(email)) {
      setError(text.invalidEmail);
      return;
    }

    try {
      setLoading(true);

      const data = await loginUser({
        email: email.trim().toLowerCase(),
        password
      });

      if (typeof onLogin === "function") {
        onLogin(data.user);
      }
    } catch (err) {
      setError(err.message || "Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-background-circle circle-one"></div>
      <div className="auth-background-circle circle-two"></div>

      <div className="auth-card">

        {/* Language Selector */}
        <div className="auth-language">
          <label htmlFor="auth-language-select">🌐 Language</label>

          <select
            id="auth-language-select"
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
          >
            {languages.map((lang) => (
              <option key={lang.code} value={lang.code}>
                {lang.name}
              </option>
            ))}
          </select>
        </div>

        {/* Brand */}
        <div className="auth-brand">
          <img
            src="/logo.png"
            alt="AgriSathi Logo"
            className="auth-logo"
          />
          <h1>AgriSathi</h1>
          <p>Your Smart Farming Companion</p>
        </div>

        {/* Login / Register Tabs */}
        <div className="auth-tabs">
          <button
            type="button"
            className={
              page === "login"
                ? "auth-tab selected"
                : "auth-tab"
            }
            onClick={() => {
              setPage("login");
              setError("");
            }}
          >
            {text.login}
          </button>

          <button
            type="button"
            className={
              page === "register"
                ? "auth-tab selected"
                : "auth-tab"
            }
            onClick={() => {
              setPage("register");
              setError("");
            }}
          >
            {text.createAccount}
          </button>
        </div>

        {/* LOGIN PAGE */}
        {page === "login" ? (
          <form onSubmit={handleLogin}>
            <div className="auth-heading">
              <h2>{text.welcome}</h2>
              <p>{text.subtitle}</p>
            </div>

            <label>{text.email}</label>
            <input
              type="email"
              placeholder={text.enterEmail}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              required
            />

            <label>{text.password}</label>

            <div className="password-field">
              <input
                type={showPassword ? "text" : "password"}
                placeholder={text.enterPassword}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                required
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>

            {error && (
              <p className="auth-error">{error}</p>
            )}

            <button
              type="submit"
              className="auth-submit"
              disabled={loading}
            >
              {loading ? text.pleaseWait : text.loginButton}
            </button>

            <p className="auth-switch">
              {text.noAccount}
              <button
                type="button"
                onClick={() => {
                  setPage("register");
                  setError("");
                }}
              >
                {text.createAccount}
              </button>
            </p>
          </form>
        ) : (

          /* REGISTER PAGE */
          <form onSubmit={handleRegister}>
            <div className="auth-heading">
              <h2>{text.registerTitle}</h2>
              <p>{text.registerSubtitle}</p>
            </div>

            <label>{text.name}</label>
            <input
              type="text"
              placeholder={text.enterName}
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoComplete="name"
              required
            />

            <label>{text.email}</label>
            <input
              type="email"
              placeholder={text.enterEmail}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              required
            />

            <label>{text.mobile}</label>
            <input
              type="tel"
              placeholder={text.enterMobile}
              value={mobile}
              onChange={(e) =>
                setMobile(
                  e.target.value.replace(/\D/g, "").slice(0, 10)
                )
              }
              maxLength={10}
              required
            />

            <label>{text.password}</label>

            <div className="password-field">
              <input
                type={showPassword ? "text" : "password"}
                placeholder={text.createPassword}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="new-password"
                required
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>

            <label>{text.confirmPassword}</label>

            <div className="password-field">
              <input
                type={showConfirm ? "text" : "password"}
                placeholder={text.confirmPlaceholder}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                autoComplete="new-password"
                required
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowConfirm(!showConfirm)}
              >
                {showConfirm ? "Hide" : "Show"}
              </button>
            </div>

            {error && (
              <p className="auth-error">{error}</p>
            )}

            <button
              type="submit"
              className="auth-submit"
              disabled={loading}
            >
              {loading ? text.pleaseWait : text.registerButton}
            </button>

            <p className="auth-switch">
              {text.alreadyAccount}
              <button
                type="button"
                onClick={() => {
                  setPage("login");
                  setError("");
                }}
              >
                {text.login}
              </button>
            </p>
          </form>
        )}

        {/* Footer */}
        <div className="auth-footer">
          {text.footer}
        </div>

      </div>
    </div>
  );
}
