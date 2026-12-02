// src/features/availability/booking.types.ts

export type MeetingDuration = 30 | 60 | 120;

export type MeetingType =
  | "coffee"
  | "walk"
  | "movie"
  | "chess"
  | "other";

export interface AvailabilityPeriod {
  id: number;
  start_at: string;
  end_at: string;
  is_available: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface CreateBookingPayload {
  booking_type: MeetingType;
  requested_start_at: string;
  duration_minutes: MeetingDuration;
  location: string | null;
  message: string | null;
}

export interface BookingResponse {
  id: number;
  booking_type: MeetingType;
  requested_start_at: string;
  duration_minutes: number;
  location: string | null;
  message: string | null;
  hold_expires_at: string | null;
  status: "pending" | "confirmed" | "rejected" | "cancelled" | "expired";
  created_at: string;
  updated_at: string;
}