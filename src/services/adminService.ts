// src/admin/services/adminService.ts
// All dashboard API calls live here, so components stay purely presentational.
import adminApi from "./adminApi";
import type {
  AdminBookingList,
  AdminOverview,
  AdminUser,
  AdminUserList,
  BookingFilter,
} from "../features/auth/type";

export async function fetchOverview(): Promise<AdminOverview> {
  const res = await adminApi.get<AdminOverview>("/admin/overview");
  return res.data;
}

export async function fetchUsers(params: {
  search?: string;
  isActive?: boolean;
  skip: number;
  limit: number;
}): Promise<AdminUserList> {
  const res = await adminApi.get<AdminUserList>("/admin/users", {
    params: {
      search: params.search || undefined,
      is_active: params.isActive,
      skip: params.skip,
      limit: params.limit,
    },
  });
  return res.data;
}

export async function setUserActive(
  userId: number,
  isActive: boolean
): Promise<AdminUser> {
  const res = await adminApi.patch<AdminUser>(
    `/admin/users/${userId}/status`,
    { is_active: isActive }
  );
  return res.data;
}

// Needs the GET /admin/bookings endpoint (see admin_bookings_endpoint.py).
export async function fetchBookings(params: {
  filter: BookingFilter;
  skip: number;
  limit: number;
}): Promise<AdminBookingList> {
  const res = await adminApi.get<AdminBookingList>("/admin/bookings", {
    params: {
      status: params.filter === "all" ? undefined : params.filter,
      skip: params.skip,
      limit: params.limit,
    },
  });
  return res.data;
}

// ADD to src/services/adminService.ts  (replaces my earlier version)
import type {
  AdminBookingDetail,
  AdminBookingUpdatePayload,
  EditableBookingStatus,
} from "../features/auth/type";

export async function fetchBookingDetail(
  bookingId: number
): Promise<AdminBookingDetail> {
  const res = await adminApi.get<AdminBookingDetail>(
    `/admin/bookings/${bookingId}`
  );
  return res.data;
}

export async function updateBookingStatus(
  bookingId: number,
  status: EditableBookingStatus
): Promise<AdminBookingDetail> {
  const res = await adminApi.patch<AdminBookingDetail>(
    `/admin/bookings/${bookingId}/status`,
    { status }
  );
  return res.data;
}


// NEW: edit details and/or status in one request. Send only changed fields.
export async function editBooking(
  bookingId: number,
  payload: AdminBookingUpdatePayload
): Promise<AdminBookingDetail> {
  const res = await adminApi.patch<AdminBookingDetail>(
    `/admin/bookings/${bookingId}`,
    payload
  );
  return res.data;
}

// fetchBookings (GET /admin/bookings?status=&skip=&limit=) stays as it was;
// just make sure its return type is AdminBookingList from the new types file.