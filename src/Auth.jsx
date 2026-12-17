
import { useState } from "react";
import "./Auth.css";

export default function Auth({ onLogin }) {
  const [page, setPage] = useState("login");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  const validEmail = (value) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

  const handleRegister = (event) => {
    event.preventDefault();
    setError("");

    if (
      !name.trim() ||
      !email.trim() ||
      !mobile.trim() ||
      !password ||
      !confirmPassword
    ) {
      setError("Please fill in all fields.");
      return;
    }

    if (!validEmail(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (!/^\d{10}$/.test(mobile)) {
      setError("Enter a valid 10-digit mobile number.");
      return;
    }

    if (password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    // Save profile details for this frontend demo.
const profile = {
  name: name.trim(),
  email: email.trim(),
  mobile: mobile.trim()
};

localStorage.setItem("agrisathiProfile", JSON.stringify(profile));

setError("Registration successful! Please login.");
    setError("Form validated! Backend registration will be connected next.");

    setPage("login");
    setPassword("");
    setConfirmPassword("");
    setShowPassword(false);
    setShowConfirm(false);
  };

  const handleLogin = (event) => {
    event.preventDefault();
    setError("");

    if (!email.trim() || !password) {
      setError("Please enter your email and password.");
      return;
    }

    if (!validEmail(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    // Demo navigation only. Real authentication comes with backend.
   const savedProfile = localStorage.getItem("agrisathiProfile");

let profile = {
  name: "Farmer",
  email: email.trim(),
  mobile: ""
};

if (savedProfile) {
  const parsedProfile = JSON.parse(savedProfile);

  if (parsedProfile.email.toLowerCase() === email.trim().toLowerCase()) {
    profile = parsedProfile;
  }
}

if (typeof onLogin === "function") {
  onLogin(profile);
}
  };

  return (
    <div className="auth-page">
      <div className="auth-background-circle circle-one"></div>
      <div className="auth-background-circle circle-two"></div>

      <div className="auth-card">
        <div className="auth-brand">
          <img src="/logo.png" alt="AgriSathi Logo" className="auth-logo" />
          <h1>AgriSathi</h1>
          <p>Your Smart Farming Companion</p>
        </div>

        <div className="auth-tabs">
          <button
            type="button"
            className={page === "login" ? "auth-tab selected" : "auth-tab"}
            onClick={() => {
              setPage("login");
              setError("");
            }}
          >
            Login
          </button>

          <button
            type="button"
            className={page === "register" ? "auth-tab selected" : "auth-tab"}
            onClick={() => {
              setPage("register");
              setError("");
            }}
          >
            Create Account
          </button>
        </div>

        {page === "login" ? (
          <form onSubmit={handleLogin}>
            <div className="auth-heading">
              <h2>Welcome Back!</h2>
              <p>Login to continue your farming journey.</p>
            </div>

            <label>Email Address</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              required
            />

            <label>Password</label>
            <div className="password-field">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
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

            {error && <p className="auth-error">{error}</p>}

            <button type="submit" className="auth-submit">
              Login →
            </button>

            <p className="auth-switch">
              Don't have an account?{" "}
              <button
                type="button"
                onClick={() => {
                  setPage("register");
                  setError("");
                }}
              >
                Create Account
              </button>
            </p>
          </form>
        ) : (
          <form onSubmit={handleRegister}>
            <div className="auth-heading">
              <h2>Create Your Account</h2>
              <p>Join AgriSathi and grow smarter.</p>
            </div>

            <label>Farmer's Full Name</label>
            <input
              type="text"
              placeholder="Enter your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoComplete="name"
              required
            />

            <label>Email Address</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              required
            />

            <label>Mobile Number</label>
            <input
              type="tel"
              placeholder="10-digit mobile number"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              maxLength={10}
              autoComplete="tel"
              required
            />

            <label>Password</label>
            <div className="password-field">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Create password"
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

            <label>Confirm Password</label>
            <div className="password-field">
              <input
                type={showConfirm ? "text" : "password"}
                placeholder="Confirm password"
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

            {error && <p className="auth-error">{error}</p>}

            <button type="submit" className="auth-submit">
              Create Account →
            </button>

            <p className="auth-switch">
              Already have an account?{" "}
              <button
                type="button"
                onClick={() => {
                  setPage("login");
                  setError("");
                }}
              >
                Login
              </button>
            </p>
          </form>
        )}

        <div className="auth-footer">
          🌿 Smart Farming | Better Decisions | Better Future
        </div>
      </div>
    </div>
  );
}
