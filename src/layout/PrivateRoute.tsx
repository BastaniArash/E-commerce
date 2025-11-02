import { Navigate } from "react-router-dom";

export default function PrivateRoute({ children, adminOnly = false }) {
  const isAdmin = localStorage.getItem("isAdmin") === "true";

  const isLoggedIn = localStorage.getItem("id");

  if (!isLoggedIn) {
    return <Navigate to="/login" replace />;
  }
  if (!isAdmin && adminOnly) {
    return <Navigate to="/not_found" replace />;
  }

  return children;
}
