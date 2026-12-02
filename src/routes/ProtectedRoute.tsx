import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAppSelector } from "../store/hooks";

export default function ProtectedRoute() {
  const { isAuthenticated, loading } = useAppSelector(
    (state) => state.auth
  );

  const location = useLocation();

  if (loading) {
    return <p>Checking your session...</p>;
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