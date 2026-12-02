
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAppSelector } from "../store/hooks";

export default function PublicRoute() {
  const { isAuthenticated, loading } = useAppSelector(
    (state) => state.auth
  );

  const location = useLocation();

  if (loading) {
    return <p>Checking your session...</p>;
  }

  if (isAuthenticated) {
    return (
      <Navigate
        to={location.state?.from ?? "/"}
        replace
        state={{ from: location }}
      />
    );
  }

  return <Outlet />;
}
