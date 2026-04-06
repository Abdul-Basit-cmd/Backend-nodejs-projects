// ─────────────────────────────────────────────
//  PROTECTED ROUTE  –  src/components/ProtectedRoute.js
//
//  Wraps any page that requires authentication.
//  While auth state is loading  → show fullscreen loader
//  Not logged in               → redirect to /login
//  Logged in                   → render children
// ─────────────────────────────────────────────

import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Loader from "./Loader";

export default function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();

  if (loading) {
    return <Loader fullscreen />;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
}
