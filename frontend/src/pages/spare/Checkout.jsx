import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { API_BASE_URL } from "../../config/api";
import { useCart } from "../../context/CartContext";
import "./Checkout.css";

const ORDERS_API = `${API_BASE_URL}/api/orders`;

function getStoredUser() {
  try {
    return JSON.parse(localStorage.getItem("user")) || null;
  } catch {
    return null;
  }
}

function Checkout() {
  const navigate = useNavigate();
  const location = useLocation();
  const { cartItems, cartTotal, clearCart } = useCart();
  const storedUser = getStoredUser();
  const token = localStorage.getItem("token");

  const [deliveryMethod, setDeliveryMethod] = useState(
    location.state?.deliveryOption || "pickup"
  );
  const [paymentMethod, setPaymentMethod] = useState("cash");
  const [customer, setCustomer] = useState({
    name: storedUser?.name || "",
    phone: storedUser?.phone || "",
    address: "",
    area: "",
  });

  const [submitting, setSubmitting] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderDetails, setOrderDetails] = useState(null);
  const [error, setError] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;
    setCustomer((previous) => ({ ...previous, [name]: value }));
    setError("");
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    if (cartItems.length === 0) {
      setError("Your cart is empty. Please add products first.");
      return;
    }
    if (!customer.name.trim()) {
      setError("Please enter your name.");
      return;
    }
    if (!/^[6-9]\d{9}$/.test(customer.phone)) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }
    if (deliveryMethod === "delivery") {
      if (!customer.address.trim() || !customer.area.trim()) {
        setError("Please enter your complete address and area.");
        return;
      }
    }

    setSubmitting(true);
    try {
      const fullAddress =
        deliveryMethod === "delivery"
          ? `${customer.address.trim()}, ${customer.area.trim()}, Palwal`
          : "Workshop Pickup - Rahul Motors, Palwal";

      const response = await fetch(ORDERS_API, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          orderType: "spare-parts",
          customerName: customer.name.trim(),
          customerPhone: customer.phone.trim(),
          deliveryMode: deliveryMethod,
          deliveryAddress: fullAddress,
          paymentMethod: paymentMethod,
          items: cartItems.map((item) => ({
            name: item.name,
            category: item.category || "",
            price: Number(item.price) || 0,
            quantity: Number(item.quantity) || 1,
          })),
          totalAmount: Number(cartTotal) || 0,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Failed to place order.");
      }

      setOrderDetails({
        orderId: data.order?._id || `RM-${Date.now()}`,
        customer: { ...customer },
        deliveryMethod,
        paymentMethod,
        total: cartTotal,
        deliveryStatus:
          deliveryMethod === "delivery"
            ? `Delivery to: ${fullAddress}`
            : "Workshop Pickup at Rahul Motors, Palwal",
      });
      setOrderPlaced(true);

      if (typeof clearCart === "function") {
        clearCart();
      }
    } catch (err) {
      setError(err.message || "Unable to connect to server. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (cartItems.length === 0 && !orderPlaced) {
    return (
      <main className="checkout-page">
        <section className="checkout-empty">
          <h2>Your cart is empty</h2>
          <p>Add spare parts before proceeding to checkout.</p>
          <button type="button" onClick={() => navigate("/spare-parts")}>
            Browse Spare Parts
          </button>
        </section>
      </main>
    );
  }

  if (orderPlaced && orderDetails) {
    return (
      <main className="checkout-page">
        <section className="checkout-success">
          <div className="checkout-success-icon">✓</div>
          <h1>Order Placed Successfully!</h1>
          <p>
            Thank you, {orderDetails.customer.name}. Your order has been saved
            with Rahul Motors.
          </p>
          <div className="checkout-order-info">
            <p>
              <strong>Order ID:</strong> {orderDetails.orderId}
            </p>
            <p>
              <strong>Total:</strong> ₹
              {orderDetails.total.toLocaleString("en-IN")}
            </p>
            <p>
              <strong>Delivery:</strong>{" "}
              {orderDetails.deliveryMethod === "pickup"
                ? "Workshop Pickup"
                : "Home Delivery"}
            </p>
            <p>
              <strong>Payment:</strong>{" "}
              {orderDetails.paymentMethod === "cash"
                ? "Cash on Pickup / Delivery"
                : "UPI on Pickup / Delivery"}
            </p>
            <p>{orderDetails.deliveryStatus}</p>
          </div>
          <p className="checkout-demo-note">
            Our team will confirm stock readiness and contact you on{" "}
            {orderDetails.customer.phone}.
          </p>
          <button type="button" onClick={() => navigate("/spare-parts")}>
            Continue Shopping
          </button>
        </section>
      </main>
    );
  }

  return (
    <main className="checkout-page">
      <div className="checkout-container">
        <div className="checkout-heading">
          <span>RAHUL MOTORS</span>
          <h1>Checkout</h1>
          <p>Complete your details to place an order request.</p>
        </div>

        <form className="checkout-layout" onSubmit={handleSubmit}>
          <div className="checkout-form-column">
            {/* 01. Customer Details */}
            <section className="checkout-card">
              <h2>01. Customer Details</h2>
              <div className="checkout-field">
                <label htmlFor="customer-name">Full Name</label>
                <input
                  id="customer-name"
                  name="name"
                  value={customer.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  autoComplete="name"
                  required
                />
              </div>
              <div className="checkout-field">
                <label htmlFor="customer-phone">Mobile Number</label>
                <input
                  id="customer-phone"
                  name="phone"
                  type="tel"
                  inputMode="numeric"
                  maxLength={10}
                  value={customer.phone}
                  onChange={handleChange}
                  placeholder="10-digit mobile number"
                  autoComplete="tel"
                  required
                />
              </div>
            </section>

            {/* 02. Delivery Method */}
            <section className="checkout-card">
              <h2>02. Delivery Method</h2>
              <label
                className={`checkout-option ${
                  deliveryMethod === "pickup" ? "selected" : ""
                }`}
              >
                <input
                  type="radio"
                  name="delivery"
                  value="pickup"
                  checked={deliveryMethod === "pickup"}
                  onChange={() => setDeliveryMethod("pickup")}
                />
                <span>
                  <strong>Workshop Pickup</strong>
                  <small>Collect from Rahul Motors, Palwal.</small>
                </span>
              </label>

              <label
                className={`checkout-option ${
                  deliveryMethod === "delivery" ? "selected" : ""
                }`}
              >
                <input
                  type="radio"
                  name="delivery"
                  value="delivery"
                  checked={deliveryMethod === "delivery"}
                  onChange={() => setDeliveryMethod("delivery")}
                />
                <span>
                  <strong>Home Delivery</strong>
                  <small>
                    Selected areas within 10 km of the workshop. Availability
                    will be confirmed.
                  </small>
                </span>
              </label>

              {deliveryMethod === "delivery" && (
                <div className="checkout-address-fields">
                  <div className="checkout-field">
                    <label htmlFor="customer-area">Area / Locality</label>
                    <input
                      id="customer-area"
                      name="area"
                      value={customer.area}
                      onChange={handleChange}
                      placeholder="Enter your area in Palwal"
                      required
                    />
                  </div>
                  <div className="checkout-field">
                    <label htmlFor="customer-address">Complete Address</label>
                    <textarea
                      id="customer-address"
                      name="address"
                      value={customer.address}
                      onChange={handleChange}
                      placeholder="House number, street, landmark"
                      rows={3}
                      required
                    />
                  </div>
                </div>
              )}
            </section>

                       {/* 03. Payment Method */}
            <section className="checkout-card">
              <h2>03. Payment Method</h2>
              <label
                className={`checkout-option ${
                  paymentMethod === "cash" ? "selected" : ""
                }`}
              >
                <input
                  type="radio"
                  name="payment"
                  value="cash"
                  checked={paymentMethod === "cash"}
                  onChange={() => setPaymentMethod("cash")}
                />
                <span>
                  <strong>Cash Payment</strong>
                  <small>Pay when collecting or receiving your order.</small>
                </span>
              </label>

              <label
                className={`checkout-option ${
                  paymentMethod === "upi" ? "selected" : ""
                }`}
              >
                <input
                  type="radio"
                  name="payment"
                  value="upi"
                  checked={paymentMethod === "upi"}
                  onChange={() => setPaymentMethod("upi")}
                />
                <span>
                  <strong>UPI Payment</strong>
                  <small>Pay via GPay / PhonePe / Paytm at pickup.</small>
                </span>
              </label>
            </section>
          </div>

          {/* Order Summary */}
          <aside className="checkout-summary">
            <h2>Order Summary</h2>
            <div className="checkout-items">
              {cartItems.map((item) => (
                <div
                  className="checkout-item"
                  key={`${item.category}-${item.id}`}
                >
                  <div className="checkout-item-image">
                    <img src={item.image} alt={item.name} />
                  </div>
                  <div className="checkout-item-details">
                    <strong>{item.name}</strong>
                    <small>Qty: {item.quantity}</small>
                    <span>
                      ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="checkout-total-row">
              <span>Subtotal</span>
              <strong>₹{cartTotal.toLocaleString("en-IN")}</strong>
            </div>

            <div className="checkout-total-row">
              <span>Delivery Charges</span>
              <span>To be confirmed</span>
            </div>

            <div className="checkout-grand-total">
              <span>Product Total</span>
              <strong>₹{cartTotal.toLocaleString("en-IN")}</strong>
            </div>

            <p className="checkout-summary-note">
              Final delivery charges and availability, if applicable, will be
              confirmed by Rahul Motors.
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
              {submitting ? "Placing Order..." : "Submit Order Request"}
            </button>

            <button
              className="checkout-back"
              type="button"
              onClick={() => navigate("/cart")}
            >
              Back to Cart
            </button>
          </aside>
        </form>
      </div>
    </main>
  );
}

export default Checkout;
