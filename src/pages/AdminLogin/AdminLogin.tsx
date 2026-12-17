// src/pages/AdminLogin/AdminLogin.tsx
import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";

import { useAppDispatch, useAppSelector } from "../../store/store";
import {
  checkAdminSession,
  clearAdminError,
  loginAdmin,
} from "../../features/auth/adminSlice";

import "./AdminLogin.css";

function AdminLogin() {
  const dispatch = useAppDispatch();
  const { status, error } = useAppSelector((state) => state.admin);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  // On page load / refresh, find out whether an admin session already exists.
  useEffect(() => {
    if (status === "idle") {
      dispatch(checkAdminSession());
    }
  }, [status, dispatch]);

  // Already logged in -> go straight to the admin panel.
  if (status === "authenticated") {
    return <Navigate to="/admin" replace />;
  }

  if (status === "idle" || status === "checking") {
    return (
      <div className="admin-login-page">
        <div className="admin-login-form">
          <h2>Checking admin session...</h2>
          <p>Please wait.</p>
        </div>
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    dispatch(clearAdminError());

    // On success the slice sets status = "authenticated",
    // and the <Navigate> above redirects to /admin.
    await dispatch(loginAdmin({ email, password }));
    setLoading(false);
  };

  return (
    <div className="admin-login-page">
      <form className="admin-login-form" onSubmit={handleSubmit}>
        <h1>Admin Login</h1>
        <p>Enter your credentials to continue.</p>

        <div className="admin-form-group">
          <label htmlFor="email">Email address</label>
          <input
            id="email"
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="username"
            required
          />
        </div>

        <div className="admin-form-group">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
            required
          />
        </div>

        {error && <div className="admin-login-message">{error}</div>}

        <button type="submit" disabled={loading}>
          {loading ? "Authenticating..." : "Continue"}
        </button>
      </form>
    </div>
  );
}

export default AdminLogin;
