
import { Navigate, useLocation } from "react-router-dom";

function ProtectedRoute({ children }) {
  const location = useLocation();

  // Check whether a login token exists.
  const token = localStorage.getItem("token");

  // If the user is not logged in, redirect to Login.
  if (!token) {
    return (
      <Navigate
        to="/login"
        state={{ from: location }}
        replace
      />
    );
  }

  // If the token exists, show the requested page.
  return children;
}

export default ProtectedRoute;
