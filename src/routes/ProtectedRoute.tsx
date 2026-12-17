// src/routes/ProtectedRoute.tsx
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAppSelector } from "../store/hooks";
import SessionLoader from "../SessionLoader/SessionLoader";

export default function ProtectedRoute() {
  const { isAuthenticated, loading } = useAppSelector(
    (state) => state.auth
  );

  const location = useLocation();

  if (loading) {
    return <SessionLoader title="Checking your session" />;
  }

  if (!isAuthenticated) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: location }}
      />
    );
  }

  return <Outlet />;
}