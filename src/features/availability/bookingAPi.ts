import api from "../../services/api";
import type { CreateBookingPayload } from "./booking.types";

export type BookingStatus =
  | "pending"
  | "confirmed"
  | "rejected"
  | "cancelled"
  | "over"
  | "done";

export interface BookingResponse {
  id: number;
  user_id: number;
  slot_id: number | null;
  booking_type: string;
  request_type: "slot" | "custom";
  requested_start_at: string;
  duration_minutes: number;
  location: string | null;
  message: string | null;
  hold_expires_at: string | null;
  status: BookingStatus;
  created_at: string;
  updated_at: string;
}

export async function createBooking(
  payload: CreateBookingPayload
): Promise<BookingResponse> {
  const response = await api.post<BookingResponse>(
    "/bookings",
    payload
  );

  return response.data;
}


// export async function getMyBookings(): Promise<BookingResponse[]> {
//   const response = await api.get<BookingResponse[]>("/bookings/mine");
//   return response.data;
// }

export async function getMyBookings(): Promise<BookingResponse[]> {
  const response = await api.get<BookingResponse[]>("/bookings/mine");
  return response.data;
}