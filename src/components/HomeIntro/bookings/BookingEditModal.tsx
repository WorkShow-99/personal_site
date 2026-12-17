// src/components/HomeIntro/bookings/BookingEditModal.tsx
// Centered edit overlay: session details + status, saved in one request.
import { useEffect, useState } from "react";
import axios from "axios";

import { editBooking } from "../../../services/adminService";
import { getAllowedTransitions, getCanEditDetails } from "./bookingRules";

import type {
  AdminBooking,
  AdminBookingDetail,
  AdminBookingUpdatePayload,
  BookingType,
  EditableBookingStatus,
} from "../../../features/auth/type";
import {
  capitalize,
  formatDateTime,
  fromIstInputValue,
  nowIstInputValue,
  toIstInputValue,
} from "./bookingFormat";

const BOOKING_TYPES: BookingType[] = ["coffee", "walk", "movie", "chess", "other"];

// Hard-to-undo transitions get an "are you sure?".
const CONFIRM_TEXT: Partial<Record<EditableBookingStatus, string>> = {
  cancelled: "Cancel this confirmed booking?",
  done: "Mark this booking as done? This cannot be undone.",
};

interface Props {
  booking: AdminBooking;
  onClose: () => void;
  onSaved: (updated: AdminBookingDetail) => void;
}

// FastAPI returns a string for HTTPException and an array for validation errors.
function extractError(err: unknown): string {
  if (axios.isAxiosError(err)) {
    const detail = err.response?.data?.detail;
    if (typeof detail === "string") return detail;
    if (Array.isArray(detail) && detail.length > 0) {
      return detail.map((d: { msg?: string }) => d.msg).filter(Boolean).join(". ");
    }
  }
  return "Could not save the booking.";
}

function BookingEditModal({ booking, onClose, onSaved }: Props) {
//   const transitions = booking.allowed_transitions ?? [];
//   const canEditDetails =
//     booking.can_edit_details ?? transitions.length > 0;

const transitions = getAllowedTransitions(booking);
const canEditDetails = getCanEditDetails(booking);
  const initialStart = toIstInputValue(booking.requested_start_at);

  const [status, setStatus] = useState<EditableBookingStatus | "">("");
  const [type, setType] = useState<string>(booking.booking_type);
  const [start, setStart] = useState(initialStart);
  const [duration, setDuration] = useState(String(booking.duration_minutes));
  const [location, setLocation] = useState(booking.location ?? "");
  const [message, setMessage] = useState(booking.message ?? "");

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  // Send only what actually changed.
  const payload: AdminBookingUpdatePayload = {};
  if (status) payload.status = status;
  if (canEditDetails) {
    if (type !== booking.booking_type) payload.booking_type = type as BookingType;
    if (start && start !== initialStart) {
      payload.requested_start_at = fromIstInputValue(start);
    }
    if (Number(duration) !== booking.duration_minutes) {
      payload.duration_minutes = Number(duration);
    }
    if (location !== (booking.location ?? "")) payload.location = location;
    if (message !== (booking.message ?? "")) payload.message = message;
  }
  const hasChanges = Object.keys(payload).length > 0;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (!hasChanges) return;

    const minutes = Number(duration);
    if (canEditDetails && (!Number.isInteger(minutes) || minutes < 15 || minutes > 480)) {
      setError("Duration must be a whole number between 15 and 480 minutes.");
      return;
    }
    if (canEditDetails && !start) {
      setError("Please choose a date and time.");
      return;
    }

    // const confirmText = status ? CONFIRM_TEXT[status] : undefined;
    const confirmText =
  status === "rejected" && booking.status === "confirmed"
    ? "Reject this confirmed booking?"
    : status
    ? CONFIRM_TEXT[status]
    : undefined;
    
    if (confirmText && !window.confirm(confirmText)) return;

    setSaving(true);
    try {
      const updated = await editBooking(booking.id, payload);
      onSaved(updated);
    } catch (err) {
      setError(extractError(err));
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="adm-modal-overlay" onClick={onClose}>
      <form
        className="adm-modal"
        role="dialog"
        aria-modal="true"
        aria-label={`Edit booking ${booking.id}`}
        onClick={(e) => e.stopPropagation()}
        onSubmit={handleSubmit}
      >
        <header className="adm-modal-header">
          <div>
            <h2>Edit booking #{booking.id}</h2>
            <span className="adm-muted">
              {booking.user?.name} · currently{" "}
              <span className={`adm-badge adm-badge-${booking.status}`}>
                {booking.status}
              </span>
            </span>
          </div>
          <button type="button" className="adm-btn" onClick={onClose} aria-label="Close">
            ✕
          </button>
        </header>

        <div className="adm-modal-body">
          <label className="adm-field">
            <span>Status</span>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as EditableBookingStatus | "")}
            >
              <option value="">Keep as {capitalize(booking.status)}</option>
              {transitions.map((s) => (
                <option key={s} value={s}>
                  Change to {capitalize(s)}
                </option>
              ))}
            </select>
          </label>

          <h3 className="adm-modal-subtitle">Session details</h3>

          {!canEditDetails && (
            <div className="adm-hint">
              The session has already started, so only the status can be changed.
            </div>
          )}

          <div className="adm-field-row">
            <label className="adm-field">
              <span>Type</span>
              <select
                value={type}
                onChange={(e) => setType(e.target.value)}
                disabled={!canEditDetails}
              >
                {BOOKING_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {capitalize(t)}
                  </option>
                ))}
              </select>
            </label>

            <label className="adm-field">
              <span>Duration (minutes)</span>
              <input
                type="number"
                min={15}
                max={480}
                step={15}
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                disabled={!canEditDetails}
              />
            </label>
          </div>

          <label className="adm-field">
            <span>Date and time (IST)</span>
            <input
              type="datetime-local"
              value={start}
              min={nowIstInputValue()}
              onChange={(e) => setStart(e.target.value)}
              disabled={!canEditDetails}
            />
            <small className="adm-muted">
              Currently {formatDateTime(booking.requested_start_at)}
            </small>
          </label>

          <label className="adm-field">
            <span>Location</span>
            <input
              type="text"
              maxLength={255}
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              disabled={!canEditDetails}
            />
          </label>

          <label className="adm-field">
            <span>Message</span>
            <textarea
              rows={3}
              maxLength={1000}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              disabled={!canEditDetails}
            />
          </label>

          {error && <div className="adm-alert">{error}</div>}
        </div>

        <footer className="adm-modal-footer">
          <button type="button" className="adm-btn" onClick={onClose}>
            Cancel
          </button>
          <button
            type="submit"
            className="adm-btn adm-btn-primary"
            disabled={saving || !hasChanges}
          >
            {saving ? "Saving..." : "Save changes"}
          </button>
        </footer>
      </form>
    </div>
  );
}

export default BookingEditModal;