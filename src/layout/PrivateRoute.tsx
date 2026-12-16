import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { useAuthSession } from "../context/authSession";

interface PrivateRouteProps {
  children: ReactNode;
  adminOnly?: boolean;
}

export default function PrivateRoute({ children, adminOnly = false }: PrivateRouteProps) {
  const session = useAuthSession();
  if (session === "guest") return <Navigate to="/login" replace />;
  if (adminOnly && session !== "admin") return <Navigate to="/not_found" replace />;
  return children;
}
