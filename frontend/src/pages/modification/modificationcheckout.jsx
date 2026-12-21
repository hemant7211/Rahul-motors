import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { API_BASE_URL } from "../../config/api";
import "../spare/Checkout.css";

const ORDERS_API = `${API_BASE_URL}/api/orders`;

function getStoredUser() {
  try {
    return JSON.parse(localStorage.getItem("user")) || null;
  } catch {
    return null;
  }
}

export default function ModificationCheckout() {
  const navigate = useNavigate();
  const location = useLocation();
  const storedUser = getStoredUser();
  const token = localStorage.getItem("token");

  const [request] = useState(() => {
    if (location.state?.modificationCheckout) {
      return location.state.modificationCheckout;
    }
    try {
      return JSON.parse(
        sessionStorage.getItem("rahulModificationCheckout") || "null"
      );
    } catch {
      return null;
    }
  });

  const [customer, setCustomer] = useState({
    name: storedUser?.name || "",
    phone: storedUser?.phone || "",
    carModel: "",
    variant: "",
    notes: "",
  });

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [submittedOrder, setSubmittedOrder] = useState(null);

  const money = (amount) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(Number(amount) || 0);

  if (!request) {
    return (
      <main className="checkout-page">
        <section className="checkout-empty">
          <h2>Modification request not found</h2>
          <p>
            Please return to the Modification page and select a package or
            accessory again.
          </p>
          <button type="button" onClick={() => navigate("/modification")}>
            Back to Modification Page
          </button>
        </section>
      </main>
    );
  }

  const requestLabel =
    request.type === "package"
      ? "Ready-made Package Booking"
      : request.type === "custom"
      ? "Custom Design Inquiry"
      : "Accessory Booking Request";

  function handleChange(event) {
    const { name, value } = event.target;
    setCustomer((prev) => ({ ...prev, [name]: value }));
    setError("");
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    if (!customer.name.trim()) {
      setError("Please enter your full name.");
      return;
    }
    if (!/^[6-9]\d{9}$/.test(customer.phone)) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }
    if (!customer.carModel.trim()) {
      setError("Please enter your car make and model.");
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch(ORDERS_API, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          orderType: "modification",
          vehicleInfo: `${request.vehicleType} • ${customer.carModel.trim()} ${customer.variant.trim()}`.trim(),
          deliveryMode: "workshop",
          deliveryAddress: customer.notes.trim()
            ? `Workshop Fitment (Note: ${customer.notes.trim()})`
            : "Workshop Fitment - Rahul Motors, Palwal",
          items: (request.items || []).map((item) => ({
            name: item.name,
            category: item.category || requestLabel,
            price: Number(item.price) || 0,
            labour: Number(item.labour) || 0,
            quantity: Number(item.quantity) || 1,
          })),
          totalAmount: Number(request.total) || 0,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Failed to save modification request.");
      }

      setSubmittedOrder({
        requestId: data.order?._id || `RM-MOD-${Date.now()}`,
        customer: { ...customer },
        request: { ...request },
        total: Number(request.total) || 0,
      });

      try {
        sessionStorage.removeItem("rahulModificationCheckout");
      } catch {
        // Ignore storage errors
      }
    } catch (err) {
      setError(err.message || "Unable to submit request. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (submittedOrder) {
    return (
      <main className="checkout-page">
        <section className="checkout-success">
          <div className="checkout-success-icon">✓</div>
          <p className="checkout-modification-badge">
            RAHUL MOTORS · MODIFICATIONS
          </p>
          <h1>Modification Request Saved!</h1>
          <p>
            Thank you, {submittedOrder.customer.name}. Your{" "}
            {requestLabel.toLowerCase()} has been saved to Rahul Motors.
          </p>
          <div className="checkout-order-info">
            <p>
              <strong>Order ID:</strong> {submittedOrder.requestId}
            </p>
            <p>
              <strong>Request type:</strong> {requestLabel}
            </p>
            <p>
              <strong>Vehicle:</strong> {submittedOrder.request.vehicleType} ·{" "}
              {submittedOrder.customer.carModel}{" "}
              {submittedOrder.customer.variant}
            </p>
            <p>
              <strong>Estimate:</strong> {money(submittedOrder.total)}
            </p>
          </div>
          <p className="checkout-demo-note">
            Our workshop team will review compatibility and call you shortly to
            confirm your installation slot.
          </p>
          <button type="button" onClick={() => navigate("/modification")}>
            Back to Modification Page
          </button>
        </section>
      </main>
    );
  }

  return (
    <main className="checkout-page">
      <div className="checkout-container">
        <div className="checkout-heading">
          <span>RAHUL MOTORS · MODIFICATIONS</span>
          <h1>{requestLabel}</h1>
          <p>
            Share your details so the workshop can review your modification
            request.
          </p>
        </div>

        <form className="checkout-layout" onSubmit={handleSubmit}>
          <div className="checkout-form-column">
            <section className="checkout-card">
              <h2>01. Customer Details</h2>
              <div className="checkout-field">
                <label htmlFor="mod-customer-name">Full Name</label>
                <input
                  id="mod-customer-name"
                  name="name"
                  value={customer.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  required
                />
              </div>
              <div className="checkout-field">
                <label htmlFor="mod-customer-phone">Mobile Number</label>
                <input
                  id="mod-customer-phone"
                  name="phone"
                  type="tel"
                  inputMode="numeric"
                  maxLength={10}
                  value={customer.phone}
                  onChange={handleChange}
                  placeholder="10-digit mobile number"
                  required
                />
              </div>
            </section>

            <section className="checkout-card">
              <h2>02. Vehicle Details</h2>
              <div className="checkout-field">
                <label htmlFor="mod-vehicle-type">Selected Vehicle Type</label>
                <input
                  id="mod-vehicle-type"
                  value={request.vehicleType || "Not selected"}
                  readOnly
                />
              </div>
              <div className="checkout-field">
                <label htmlFor="mod-car-model">Car Make and Model</label>
                <input
                  id="mod-car-model"
                  name="carModel"
                  value={customer.carModel}
                  onChange={handleChange}
                  placeholder="e.g. Maruti Swift"
                  required
                />
              </div>
              <div className="checkout-field">
                <label htmlFor="mod-car-variant">Variant / Year (optional)</label>
                <input
                  id="mod-car-variant"
                  name="variant"
                  value={customer.variant}
                  onChange={handleChange}
                  placeholder="e.g. VXi, 2022"
                />
              </div>
              <div className="checkout-field">
                <label htmlFor="mod-request-notes">Additional Requirements</label>
                <textarea
                  id="mod-request-notes"
                  name="notes"
                  value={customer.notes}
                  onChange={handleChange}
                  placeholder="Preferred timing, specific requirements or questions"
                  rows={4}
                />
              </div>
            </section>
          </div>
                    <aside className="checkout-summary">
            <h2>Estimate Summary</h2>
            <p className="checkout-modification-badge">{requestLabel}</p>
            <div className="checkout-items">
              {(request.items || []).map((item) => (
                <div
                  className="checkout-modification-item"
                  key={`${item.id}-${item.name}`}
                >
                  <div className="checkout-item-image">
                    {item.image ? (
                      <img src={item.image} alt={item.name} />
                    ) : (
                      <span>RM</span>
                    )}
                  </div>
                  <div className="checkout-item-details">
                    <strong>{item.name}</strong>
                    <small>Parts: {money(item.price)}</small>
                    <small>Labour: {money(item.labour)}</small>
                    <span>
                      Item total:{" "}
                      {money(
                        (Number(item.price) || 0) + (Number(item.labour) || 0)
                      )}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {request.type === "package" &&
              Array.isArray(request.packageFeatures) && (
                <div className="checkout-modification-features">
                  <strong>Package includes</strong>
                  <ul>
                    {request.packageFeatures.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                </div>
              )}

            <div className="checkout-total-row">
              <span>Parts total</span>
              <strong>{money(request.partsTotal)}</strong>
            </div>

            <div className="checkout-total-row">
              <span>Installation labour</span>
              <strong>{money(request.labourTotal)}</strong>
            </div>

            <div className="checkout-grand-total">
              <span>Estimated total</span>
              <strong>{money(request.total)}</strong>
            </div>

            <p className="checkout-summary-note">
              This is an estimate, not a payment request. Final pricing and
              appointment availability will be confirmed by Rahul Motors.
            </p>

            {error && (
              <p className="checkout-error" role="alert">
                {error}
              </p>
            )}

            <button
              className="checkout-submit"
              type="submit"
              disabled={submitting}
            >
              {submitting
                ? "Saving Request..."
                : "Submit Modification Request"}
            </button>

            <button
              className="checkout-back"
              type="button"
              onClick={() => navigate("/modification")}
            >
              Back to Modification Page
            </button>
          </aside>
        </form>
      </div>
    </main>
  );
}

