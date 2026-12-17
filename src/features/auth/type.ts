// src/admin/types.ts

export type AdminSection = "bookings" | "users" | "chats";

// "all" means no status filter; the rest map 1:1 to backend statuses.
// (Backend also has "expired" and "over"; add them here later if you want tabs for them.)
// export type BookingFilter =
//   | "all"
//   | "pending"
//   | "confirmed"
//   | "rejected"
//   | "cancelled"
//   | "done";

export type BookingFilter =
  | "all" | "pending" | "confirmed" | "rejected" | "cancelled" | "expired" | "done";

  
export interface AdminOverview {
  total_users: number;
  active_users: number;
  admin_users: number;
  total_bookings: number;
  pending_bookings: number;
  confirmed_bookings: number;
  rejected_bookings: number;
  cancelled_bookings: number;
  expired_bookings: number;
  over_bookings: number;
  done_bookings: number;
}

export interface AdminUser {
  id: number;
  name: string;
  email: string;
  is_active: boolean;
  is_admin: boolean;
}

export interface AdminUserList {
  total: number;
  skip: number;
  limit: number;
  users: AdminUser[];
}

// Only fields we are sure exist; extend to match your AdminBookingResponse schema.
// export interface AdminBooking {
//   id: number;
//   user_id: number;
//   status: string;
//   created_at?: string;
// }

export interface AdminBookingList {
  total: number;
  skip: number;
  limit: number;
  bookings: AdminBooking[];
}

export type BookingType = "coffee" | "walk" | "movie" | "chess" | "other";


// src/types/adminBooking.types.ts  (replaces my earlier version)
// Shapes match your backend's AdminBookingResponse (booking + nested user).

export type BookingStatus =
  | "pending"
  | "confirmed"
  | "rejected"
  | "cancelled"
  | "expired"
  | "over"
  | "done";

// Statuses the admin can move a booking INTO.
export type EditableBookingStatus =
  | "pending"
  | "confirmed"
  | "rejected"
  | "cancelled"
  | "done";

export interface AdminBookingUser {
  id: number;
  name: string;
  email: string;
}

export interface AdminBooking {
  id: number;
  user_id: number;
  user: AdminBookingUser;
  booking_type: string;
  requested_start_at: string;
  duration_minutes: number;
  location?: string | null;
  message?: string | null;
  status: BookingStatus | string;
  created_at?: string;
  // Computed by the backend from booking_rules.py:
  // allowed_transitions: EditableBookingStatus[]; // empty = locked
  // edit_lock_reason: string | null;

  allowed_transitions?: EditableBookingStatus[];
edit_lock_reason?: string | null;
can_edit_details?: boolean;
   // computed by the backend
  
  // can_edit_details?: boolean;   // <-- this is the missing one
}

export interface AdminBookingList {
  total: number;
  skip: number;
  limit: number;
  bookings: AdminBooking[];
}

// Detail has the same shape; extra fields (slot_id, request_type, ...) still show.
export interface AdminBookingDetail extends AdminBooking {
  [key: string]: unknown;
}


// 2) Add this new type:
export interface AdminBookingUpdatePayload {
  status?: EditableBookingStatus;
  booking_type?: BookingType;
  requested_start_at?: string; // ISO with offset, e.g. 2026-12-20T15:30:00+05:30
  duration_minutes?: number;
  location?: string;
  message?: string;
}
