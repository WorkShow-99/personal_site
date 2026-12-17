// src/features/auth/adminSlice.ts
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

import {
  getCurrentAdmin,
  loginAdminRequest,
  logoutAdminRequest,
} from "../../services/adminAuth";
import type { AdminProfile } from "../../services/adminAuth";

// idle         -> nothing checked yet (page just loaded)
// checking     -> verifying an existing session / logging in
// authenticated / unauthenticated -> final answers
export type AdminStatus =
  | "idle"
  | "checking"
  | "authenticated"
  | "unauthenticated";

interface AdminState {
  admin: AdminProfile | null;
  status: AdminStatus;
  error: string | null;
}

const initialState: AdminState = {
  admin: null,
  status: "idle",
  error: null,
};

function errorMessage(error: unknown, fallback: string): string {
  if (axios.isAxiosError(error)) {
    const detail = error.response?.data?.detail;
    return typeof detail === "string" ? detail : fallback;
  }
  return error instanceof Error ? error.message : fallback;
}

// Runs on every page load / refresh. The axios interceptor transparently
// refreshes the access token if /admin/me returns 401.
export const checkAdminSession = createAsyncThunk<
  AdminProfile,
  void,
  { state: { admin: AdminState }; rejectValue: string }
>(
  "admin/checkSession",
  async (_, { rejectWithValue }) => {
    try {
      return await getCurrentAdmin();
    } catch (error) {
      return rejectWithValue(errorMessage(error, "Not authenticated."));
    }
  },
  {
    // Avoid duplicate calls (e.g. React StrictMode double effects).
    condition: (_, { getState }) => getState().admin.status === "idle",
  }
);

export const loginAdmin = createAsyncThunk<
  AdminProfile,
  { email: string; password: string },
  { rejectValue: string }
>("admin/login", async ({ email, password }, { rejectWithValue }) => {
  try {
    await loginAdminRequest(email, password);
    return await getCurrentAdmin();
  } catch (error) {
    return rejectWithValue(
      errorMessage(error, "Unable to login. Please check your credentials.")
    );
  }
});

export const logoutAdmin = createAsyncThunk("admin/logout", async () => {
  try {
    await logoutAdminRequest();
  } catch {
    // Even if the request fails, clear local state.
  }
});

const adminSlice = createSlice({
  name: "admin",
  initialState,
  reducers: {
    // Dispatched by the axios interceptor when refresh fails mid-session.
    sessionExpired(state) {
      state.admin = null;
      state.status = "unauthenticated";
    },
    clearAdminError(state) {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // --- session check on refresh ---
      .addCase(checkAdminSession.pending, (state) => {
        state.status = "checking";
      })
      .addCase(checkAdminSession.fulfilled, (state, action) => {
        state.admin = action.payload;
        state.status = "authenticated";
        state.error = null;
      })
      .addCase(checkAdminSession.rejected, (state) => {
        state.admin = null;
        state.status = "unauthenticated";
      })
      // --- login ---
      .addCase(loginAdmin.pending, (state) => {
        state.error = null;
      })
      .addCase(loginAdmin.fulfilled, (state, action) => {
        state.admin = action.payload;
        state.status = "authenticated";
        state.error = null;
      })
      .addCase(loginAdmin.rejected, (state, action) => {
        state.admin = null;
        state.status = "unauthenticated";
        state.error = action.payload ?? "Login failed.";
      })
      // --- logout ---
      .addCase(logoutAdmin.fulfilled, (state) => {
        state.admin = null;
        state.status = "unauthenticated";
        state.error = null;
      });
  },
});

export const { sessionExpired, clearAdminError } = adminSlice.actions;
export default adminSlice.reducer;
