// src/routes/AdminRoute.tsx
import { useEffect } from "react";
import { Navigate, Outlet } from "react-router-dom";

import { useAppDispatch, useAppSelector } from "../store/store";
import { checkAdminSession } from "../features/auth/adminSlice";

// Guards every /admin/* page except /admin/login.
function AdminRoute() {
  const dispatch = useAppDispatch();
  const status = useAppSelector((state) => state.admin.status);

  useEffect(() => {
    if (status === "idle") {
      dispatch(checkAdminSession());
    }
  }, [status, dispatch]);

  if (status === "idle" || status === "checking") {
    return <div style={{ padding: 24 }}>Checking admin session...</div>;
  }

  if (status === "unauthenticated") {
    return <Navigate to="/admin/login" replace />;
  }

  return <Outlet />;
}

export default AdminRoute;