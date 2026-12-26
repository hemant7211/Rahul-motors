import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { API_BASE_URL } from "../../config/api";
import { Eye, EyeOff, ArrowLeft } from "lucide-react";
import "./Login.css";

function Login() {
  const navigate = useNavigate();
  const [loginType, setLoginType] = useState("customer");

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
    setErrorMsg("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (loading) return;

    setErrorMsg("");
    setSuccessMsg("");
    setLoading(true);

    try {
      const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: formData.email.trim().toLowerCase(),
          password: formData.password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Login failed.");
      }

      if (loginType === "admin" && data.user.role !== "admin") {
        throw new Error(
          "This account is not authorized for Owner/Admin login."
        );
      }

      if (loginType === "customer" && data.user.role !== "user") {
        throw new Error("Please select Owner/Admin login for this account.");
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      const isAdmin = data.user.role === "admin";

      setSuccessMsg(
        isAdmin
          ? "Owner login successful! Redirecting to Admin Dashboard..."
          : "Login successful! Welcome to Rahul Motors."
      );

      setFormData({ email: "", password: "" });

      setTimeout(() => {
        navigate(isAdmin ? "/admin" : "/", { replace: true });
        window.location.reload();
      }, 900);
    } catch (error) {
      console.error("Login error:", error);
      setErrorMsg(
        error.message || "Unable to connect to backend. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-page">
      <section className="auth-container">
        {/* Left branding panel */}
        <div className="auth-brand-panel">
          <div className="auth-brand-content">
            <span className="auth-eyebrow">WELCOME TO</span>

            <h1>
              RAHUL
              <span>MOTORS</span>
            </h1>

            <div className="auth-brand-line" />

            <p className="auth-brand-subtitle">Automotive Solutions</p>

            <p className="auth-brand-description">
              Your journey to reliable automotive care starts here.
            </p>

            <span className="auth-brand-footer">BY GLS GROUP</span>
          </div>
        </div>

        {/* Right login panel */}
        <div className="auth-form-panel">
          <div className="auth-form-wrapper">
            <Link to="/" className="auth-back-link" aria-label="Back to Home">
              <ArrowLeft size={22} color="#d97706" strokeWidth={2.5} />
            </Link>

            <span className="auth-section-label">YOUR ACCOUNT</span>

            <h2>Welcome back</h2>

            <p className="auth-description">
              Login to continue with Rahul Motors.
            </p>

            {/* Customer/Admin login selector */}
            <div className="auth-role-selector">
              <button
                type="button"
                className={loginType === "customer" ? "active" : ""}
                onClick={() => {
                  setLoginType("customer");
                  setErrorMsg("");
                }}
              >
                Customer
              </button>

              <button
                type="button"
                className={loginType === "admin" ? "active" : ""}
                onClick={() => {
                  setLoginType("admin");
                  setErrorMsg("");
                }}
              >
                Admin
              </button>
            </div>

            {errorMsg && (
              <div className="auth-alert auth-alert-error" role="alert">
                {errorMsg}
              </div>
            )}

            {successMsg && (
              <div className="auth-alert auth-alert-success" role="status">
                {successMsg}
              </div>
            )}

            <form onSubmit={handleSubmit} className="auth-form">
              <div className="auth-field">
                <label htmlFor="login-email">Email Address</label>

                <input
                  id="login-email"
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  autoComplete="email"
                  required
                />
              </div>

              <div className="auth-field">
                <label htmlFor="login-password">Password</label>

                <div className="auth-password-wrap">
                  <input
                    id="login-password"
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleChange}
                    autoComplete="current-password"
                    required
                  />
                  <button
                    type="button"
                    className="auth-eye-btn"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label="Toggle password visibility"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="auth-submit-btn"
                disabled={loading}
              >
                {loading
                  ? "Verifying..."
                  : loginType === "admin"
                    ? "Owner Login"
                    : "Login to Account"}

                <span>→</span>
              </button>
            </form>

            {loginType === "customer" && (
              <p className="auth-switch-text">
                New to Rahul Motors?{" "}
                <Link to="/signup">Create an account</Link>
              </p>
            )}

            {loginType === "admin" && (
              <p className="auth-security-note">
                Owner access is restricted to authorized accounts.
              </p>
            )}

            <p className="auth-terms">
              By continuing, you agree to Rahul Motors' terms and privacy
              policy.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Login;
