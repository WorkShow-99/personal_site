// src/services/adminAuth.ts
import adminApi from "./adminApi";

export interface AdminProfile {
  id: number;
  name: string;
  email: string;
  is_admin: boolean;
}

export async function loginAdminRequest(
  email: string,
  password: string
): Promise<void> {
  // Backend validates credentials and sets the httpOnly cookies.
  await adminApi.post("/admin/auth/login", { email, password });
}

export async function getCurrentAdmin(): Promise<AdminProfile> {
  const response = await adminApi.get<AdminProfile>("/admin/me");

  if (!response.data.is_admin) {
    throw new Error("Administrator access denied.");
  }

  return response.data;
}

export async function refreshAdminSession(): Promise<void> {
  await adminApi.post("/admin/auth/refresh");
}

export async function logoutAdminRequest(): Promise<void> {
  await adminApi.post("/admin/auth/logout");
}