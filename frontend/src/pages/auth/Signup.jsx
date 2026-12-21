import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff} from "lucide-react";
import { API_BASE_URL } from "../../config/api";
import "./Signup.css";
function Signup() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrorMsg("");
  };
  const handleSubmit = async (event) => {
    event.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");
    if (!/^[6-9]\d{9}$/.test(formData.phone.trim())) {
      setErrorMsg("Please enter a valid 10-digit Indian mobile number.");
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      setErrorMsg("Password aur Confirm Password match nahi kar rahe.");
      return;
    }
    setLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/api/auth/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim().toLowerCase(),
          phone: formData.phone.trim(),
          password: formData.password,
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Signup failed. Please try again.");
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      setSuccessMsg("Account created! Redirecting to Rahul Motors...");
      setTimeout(() => {
        navigate("/");
        window.location.reload();
      }, 1000);
    } catch (error) {
      setErrorMsg(
        error.message || "Server se connect nahi ho paya. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-page signup-page">
      <section className="auth-container signup-container">
        {/* Brand panel */}
        <div className="auth-brand-panel">
          <div className="auth-brand-content">
            <span className="auth-eyebrow">JOIN OUR COMMUNITY</span>

            <h1>
              RAHUL <span>MOTORS</span>
            </h1>

            <div className="auth-brand-line" />

            <p className="auth-brand-subtitle">
              Complete Automotive Care • Palwal
            </p>
            <span className="auth-brand-footer">BY GLS GROUP</span>
          </div>
        </div>

        {/* Signup form */}
        <div className="auth-form-panel">
          <div className="auth-form-wrapper signup-form-wrapper">
            <div className="signup-top-bar">
              <Link to="/" className="auth-back-link">
                ← Back to Home
              </Link>
              <span className="auth-section-label">REGISTRATION</span>
            </div>

            <h2>Create account</h2>
            <p className="auth-description">Enter your details to get started.</p>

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
              {/* Row 1: Name + Mobile */}
              <div className="signup-row-2">
                <div className="auth-field">
                  <label htmlFor="signup-name">Full Name</label>
                  <input
                    id="signup-name"
                    type="text"
                    name="name"
                    placeholder="Full name"
                    value={formData.name}
                    onChange={handleChange}
                    autoComplete="name"
                    required
                  />
                </div>

                <div className="auth-field">
                  <label htmlFor="signup-phone">Mobile Number</label>
                  <input
                    id="signup-phone"
                    type="tel"
                    name="phone"
                    placeholder="10-digit number"
                    value={formData.phone}
                    onChange={handleChange}
                    autoComplete="tel"
                    inputMode="numeric"
                    maxLength={10}
                    required
                  />
                </div>
              </div>

              {/* Row 2: Email */}
              <div className="auth-field">
                <label htmlFor="signup-email">Email Address</label>
                <input
                  id="signup-email"
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  autoComplete="email"
                  required
                />
              </div>

              {/* Row 3: Password + Confirm Password */}
              <div className="signup-row-2">
                <div className="auth-field">
                  <label htmlFor="signup-password">Password</label>
                  <div className="auth-password-wrap">
                    <input
                      id="signup-password"
                      type={showPassword ? "text" : "password"}
                      name="password"
                      placeholder="Min. 8 chars"
                      value={formData.password}
                      onChange={handleChange}
                      autoComplete="new-password"
                      minLength={8}
                      required
                    />
                    <button
                      type="button"
                      className="auth-eye-btn"
                      onClick={() => setShowPassword(!showPassword)}
                      aria-label="Toggle password visibility"
                    >
                      {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                </div>

                <div className="auth-field">
                  <label htmlFor="signup-confirm-password">Confirm Password</label>
                  <div className="auth-password-wrap">
                    <input
                      id="signup-confirm-password"
                      type={showConfirm ? "text" : "password"}
                      name="confirmPassword"
                      placeholder="Re-enter password"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      autoComplete="new-password"
                      minLength={8}
                      required
                    />
                    <button
                      type="button"
                      className="auth-eye-btn"
                      onClick={() => setShowConfirm(!showConfirm)}
                      aria-label="Toggle confirm password visibility"
                    >
                      {showConfirm ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="auth-submit-btn"
                disabled={loading}
              >
                {loading ? "Creating Account..." : "Create Customer Account"}
                <span>→</span>
              </button>
            </form>

            <p className="auth-switch-text">
              Already have an account? <Link to="/login">Login</Link>
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Signup;
