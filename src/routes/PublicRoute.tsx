
// import { Navigate, Outlet, useLocation } from "react-router-dom";
// import { useAppSelector } from "../store/hooks";

// export default function PublicRoute() {
//   const { isAuthenticated, loading } = useAppSelector(
//     (state) => state.auth
//   );

//   const location = useLocation();

  
//   if (loading) {
//     return <p>Checking your session...</p>;
//   }

//   if (isAuthenticated) {
//     return (
//       <Navigate
//         to={location.state?.from ?? "/"}
//         replace
//         state={{ from: location }}
//       />
//     );
//   }

//   return <Outlet />;
// }







// src/routes/PublicRoute.tsx
// Guards /login and /register: logged-in users are sent away from them.
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAppSelector } from "../store/hooks";
import SessionLoader from "../SessionLoader/SessionLoader";

export default function PublicRoute() {
  const { isAuthenticated, loading } = useAppSelector(
    (state) => state.auth
  );

  const location = useLocation();

  if (loading) {
    return (
      <SessionLoader
        title="Checking your session"
        subtitle="Hang tight, this only takes a moment."
      />
    );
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