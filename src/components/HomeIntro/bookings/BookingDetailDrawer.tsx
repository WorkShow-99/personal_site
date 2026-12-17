// src/components/HomeIntro/bookings/BookingDetailDrawer.tsx
// Read-only details. The "Edit" button opens BookingEditModal on top.
import { useEffect, useState } from "react";

import { fetchBookingDetail } from "../../../services/adminService";
import type { AdminBookingDetail } from "../../../features/auth/type";
import BookingEditModal from "./BookingEditModal";
import { capitalize, formatDateTime } from "./bookingFormat";

import { getAllowedTransitions, getLockReason } from "./bookingRules";



import "./BookingDetailDrawer.css"




interface Props {
  bookingId: number;
  onClose: () => void;
  onUpdated: () => void; // tell the list/counts to refresh
}

// Shown in the fixed sections below; everything else scalar goes under "More details".
const SHOWN_KEYS = new Set([
  "id",
  "status",
  "user",
  "user_id",
  "booking_type",
  "requested_start_at",
  "duration_minutes",
  "location",
  "message",
  "allowed_transitions",
  "edit_lock_reason",
  "can_edit_details",
]);

function humanize(key: string): string {
  return capitalize(key.replace(/_/g, " "));
}

function formatExtra(key: string, value: unknown): string {
  if (value === null || value === undefined || value === "") return "—";
  if (typeof value === "boolean") return value ? "Yes" : "No";
  if (typeof value === "string" && key.endsWith("_at")) return formatDateTime(value);
  return String(value);
}

function BookingDetailDrawer({ bookingId, onClose, onUpdated }: Props) {
  const [detail, setDetail] = useState<AdminBookingDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [editing, setEditing] = useState(false);
  const [justSaved, setJustSaved] = useState(false);

  
  useEffect(() => {
    let active = true;
    setLoading(true);
    setLoadError("");

    fetchBookingDetail(bookingId)
      .then((d) => active && setDetail(d))
      .catch(() => active && setLoadError("Could not load this booking."))
      .finally(() => active && setLoading(false));

    return () => {
      active = false;
    };
  }, [bookingId]);

  // Escape closes the drawer, unless the edit modal is open (it handles its own Escape).
  useEffect(() => {
    if (editing) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, editing]);

//   const transitions = detail?.allowed_transitions ?? [];
const transitions = detail ? getAllowedTransitions(detail) : [];
const locked = detail ? transitions.length === 0 : false;
// const lockReason = detail ? getLockReason(detail) : "";

// const transitions = detail ? getAllowedTransitions(detail) : [];
// const locked = detail ? transitions.length === 0 : false;
const lockReason = detail ? getLockReason(detail) : "";



  const extraFields = detail
    ? Object.entries(detail).filter(
        ([key, value]) =>
          !SHOWN_KEYS.has(key) && (value === null || typeof value !== "object")
      )
    : [];

  return (
    <>
      <div className="adm-overlay" onClick={onClose}>
        <aside
          className="adm-drawer"
          role="dialog"
          aria-modal="true"
          aria-label={`Booking ${bookingId}`}
          onClick={(e) => e.stopPropagation()}
        >
          <header className="adm-drawer-header">
            <div>
              <h2>Booking #{bookingId}</h2>
              {detail && (
                <span className={`adm-badge adm-badge-${detail.status}`}>
                  {detail.status}
                </span>
              )}
            </div>
            <div className="adm-header-actions">
              <button
                className="adm-btn adm-btn-primary"
                disabled={!detail || locked}
                title={locked ? detail?.edit_lock_reason ?? lockReason : "Edit booking"}
                onClick={() => {
                  setJustSaved(false);
                  setEditing(true);
                }}
              >
                Edit
              </button>
              <button className="adm-btn" onClick={onClose} aria-label="Close">
                ✕
              </button>
            </div>
          </header>

          <div className="adm-drawer-body">
            {loading && <div className="adm-muted">Loading booking...</div>}
            {loadError && <div className="adm-alert">{loadError}</div>}
            {justSaved && <div className="adm-success">Booking updated.</div>}

            {detail && (
              <>
                <section className="adm-drawer-section">
                  <h3>Guest</h3>
                  <dl className="adm-dl">
                    <dt>Name</dt>
                    <dd>{detail.user?.name ?? "—"}</dd>
                    <dt>Email</dt>
                    <dd>{detail.user?.email ?? "—"}</dd>
                    <dt>User ID</dt>
                    <dd>{detail.user_id}</dd>
                  </dl>
                </section>

                <section className="adm-drawer-section">
                  <h3>Session</h3>
                  <dl className="adm-dl">
                    <dt>Type</dt>
                    <dd>{capitalize(detail.booking_type)}</dd>
                    <dt>When</dt>
                    <dd>{formatDateTime(detail.requested_start_at)}</dd>
                    <dt>Duration</dt>
                    <dd>{detail.duration_minutes} minutes</dd>
                    <dt>Location</dt>
                    <dd>{detail.location || "—"}</dd>
                    <dt>Message</dt>
                    <dd>{detail.message || "—"}</dd>
                  </dl>
                </section>

                {extraFields.length > 0 && (
                  <section className="adm-drawer-section">
                    <h3>More details</h3>
                    <dl className="adm-dl">
                      {extraFields.map(([key, value]) => (
                        <div className="adm-dl-row" key={key}>
                          <dt>{humanize(key)}</dt>
                          <dd>{formatExtra(key, value)}</dd>
                        </div>
                      ))}
                    </dl>
                  </section>
                )}

                {locked && (
                  <p className="adm-muted">
                    {detail.edit_lock_reason ??
                      `${capitalize(detail.status)} bookings can no longer be edited.`}
                  </p>
                )}
              </>
            )}
          </div>
        </aside>
      </div>

      {editing && detail && (
        <BookingEditModal
          booking={detail}
          onClose={() => setEditing(false)}
          onSaved={(updated) => {
            setDetail(updated);
            setEditing(false);
            setJustSaved(true);
            onUpdated();
          }}
        />
      )}
    </>
  );
}

export default BookingDetailDrawer;

