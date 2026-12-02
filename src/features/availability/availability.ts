import api from "../../services/api";
import type {
  AvailabilityPeriod,
  BookingResponse,
  CreateBookingPayload,
} from "./booking.types";

export async function getAvailability(
  month: string
): Promise<AvailabilityPeriod[]> {
  const response = await api.get<AvailabilityPeriod[]>("/availability", {
    params: { month },
  });

  return response.data;
}

export async function createBooking(
  payload: CreateBookingPayload
): Promise<BookingResponse> {
  const response = await api.post<BookingResponse>("/bookings", payload);

  return response.data;
}