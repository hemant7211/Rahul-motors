import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route, Link, useLocation } from "react-router-dom";

import Navbar from "./components/Navbar/Navbar";
import AboutUs from "./pages/AboutUs.jsx";
import ProtectedRoute from "./components/ProtectedRoute";
import ScrollToTop from "./components/ScrollToTop.jsx";
import { CartProvider } from "./context/CartContext";
import { AuthProvider } from "./context/AuthContext.jsx";

import AdminRoute from "./components/AdminRoute";
import AdminDashboard from "./pages/Admin/AdminDashboard";

// Home ko eager load rakhein
import Home from "./pages/home/Home";

// Lazy loading
const Contact = lazy(() => import("./pages/contact/Contact"));
const Services = lazy(() => import("./pages/services/Services"));
const Washing = lazy(() => import("./pages/washing/Washing"));
const Modification = lazy(() => import("./pages/modification/Modification"));

const ModificationCheckout = lazy(() =>
  import("./pages/modification/modificationcheckout")
);

const SpareParts = lazy(() => import("./pages/spare/Spareparts.jsx"));

const SpareProductDetails = lazy(() =>
  import("./pages/spare/Spareproductdetails")
);

const Checkout = lazy(() => import("./pages/spare/Checkout"));
const Cart = lazy(() => import("./pages/spare/Cart"));

const RentalCars = lazy(() => import("./pages/rental/RentalCars"));
const UsedCars = lazy(() => import("./pages/used/UsedCars"));

const Login = lazy(() => import("./pages/auth/Login"));
const Signup = lazy(() => import("./pages/auth/Signup"));

// Page Loader
function PageLoader() {
  return (
    <div
      style={{
        minHeight: "75vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "16px",
        background: "#111827",
        color: "#f9fafb",
      }}
    >
      <div
        style={{
          width: "48px",
          height: "48px",
          border: "4px solid rgba(217, 119, 6, 0.2)",
          borderTop: "4px solid #d97706",
          borderRadius: "50%",
          animation: "rmSpin 0.8s linear infinite",
        }}
      />

      <p
        style={{
          margin: 0,
          color: "#d97706",
          fontSize: "14px",
          fontWeight: "700",
          letterSpacing: "3px",
        }}
      >
        RAHUL MOTORS...
      </p>

      <style>{`
        @keyframes rmSpin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}

// Alag wrapper banaya taaki useLocation() BrowserRouter ke andar chal sake
function AppContent() {
  const location = useLocation();
  // Jab URL '/contact' hoga toh Navbar hide rahega (No-Scroll QR screen ke liye)
  const hideNavbar = location.pathname.toLowerCase() === "/contact";

  return (
    <>
      {!hideNavbar && <Navbar />}

      <Suspense fallback={<PageLoader />}>
        <Routes>
          {/* Public pages */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/services" element={<Services />} />
          <Route path="/washing" element={<Washing />} />
          <Route path="/modification" element={<Modification />} />

          {/* Public spare parts pages */}
          <Route path="/spare-parts" element={<SpareParts />} />
          <Route
            path="/spare-parts/:category/:id"
            element={<SpareProductDetails />}
          />

          {/* Protected pages */}
          <Route
            path="/cart"
            element={
              <ProtectedRoute>
                <Cart />
              </ProtectedRoute>
            }
          />
          <Route
            path="/checkout"
            element={
              <ProtectedRoute>
                <Checkout />
              </ProtectedRoute>
            }
          />
          <Route
            path="/modification-checkout"
            element={
              <ProtectedRoute>
                <ModificationCheckout />
              </ProtectedRoute>
            }
          />

          {/* Admin */}
          <Route
            path="/admin"
            element={
              <AdminRoute>
                <AdminDashboard />
              </AdminRoute>
            }
          />

          {/* Car pages */}
          <Route path="/rental-cars" element={<RentalCars />} />
          <Route path="/used-cars" element={<UsedCars />} />

          {/* Authentication */}
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          {/* 404 Page */}
          <Route
            path="*"
            element={
              <div
                style={{
                  minHeight: "70vh",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  background: "#111827",
                  color: "#f9fafb",
                  textAlign: "center",
                  padding: "2rem",
                }}
              >
                <h1
                  style={{
                    color: "#d97706",
                    fontSize: "48px",
                    margin: 0,
                  }}
                >
                  404
                </h1>
                <p style={{ color: "#9ca3af", margin: "10px 0 20px" }}>
                  Oops! Yeh page exist nahi karta.
                </p>
                <Link
                  to="/"
                  style={{
                    padding: "10px 20px",
                    background: "#d97706",
                    color: "#111827",
                    borderRadius: "6px",
                    textDecoration: "none",
                    fontWeight: "700",
                  }}
                >
                  Back to Home →
                </Link>
              </div>
            }
          />
        </Routes>
      </Suspense>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <AuthProvider>
        <CartProvider>
          <AppContent />
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
