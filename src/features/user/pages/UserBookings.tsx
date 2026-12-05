import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  CalendarDays,
  CalendarClock,
  Clock3,
  MapPin,
  MessageCircle,
  RefreshCw,
  ArrowUpRight,
} from "lucide-react";

import {
  getMyBookings,
  type BookingResponse,
} from "../../../features/availability/bookingAPi";

import "./UserBooking.css";

type BookingTab = "upcoming" | "pending" | "past" | "all";



const tabs: { label: string; value: BookingTab }[] = [
  { label: "Upcoming", value: "upcoming" },
  { label: "Pending", value: "pending" },
  { label: "Past", value: "past" },
  { label: "All", value: "all" },
];

const statusLabels: Record<BookingResponse["status"], string> = {
  pending: "Awaiting approval",
  confirmed: "Confirmed",
  rejected: "Rejected",
  cancelled: "Cancelled",

  done: "Completed",
  over: "Overdue",

};

const TZ = "Asia/Kolkata";

function getStartTime(booking: BookingResponse) {
  return new Date(booking.requested_start_at).getTime();
}

function getEndTime(booking: BookingResponse) {
  return getStartTime(booking) + booking.duration_minutes * 60_000;
}

function formatDate(value: string | number) {
  return new Intl.DateTimeFormat("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: TZ,
  }).format(new Date(value));
}

function formatTime(value: string | number) {
  return new Intl.DateTimeFormat("en-IN", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone: TZ,
  }).format(new Date(value));
}

function dayKey(ms: number) {
  // YYYY-MM-DD in IST
  return new Intl.DateTimeFormat("en-CA", { timeZone: TZ }).format(
    new Date(ms)
  );
}

function daysBetween(fromMs: number, toMs: number) {
  return Math.round(
    (Date.parse(dayKey(toMs)) - Date.parse(dayKey(fromMs))) / 86_400_000
  );
}

function getMeetingLabel(type: string) {
  const labels: Record<string, string> = {
    coffee: "Coffee meetup",
    walk: "A walk together",
    movie: "Movie meetup",
    chess: "Chess meetup",
    other: "Other meetup",
  };

  return labels[type] ?? "Meetup";
}

function getStatusClass(status: BookingResponse["status"]) {
  switch (status) {
    case "confirmed":
      return "booking-status booking-status--confirmed";
    case "pending":
      return "booking-status booking-status--pending";
    case "rejected":
      return "booking-status booking-status--inactive";
    case "cancelled":
      return "booking-status booking-status--cancelled";
  }
}

function getCardClass(status: BookingResponse["status"]) {

  const tone = status === "rejected" ? "inactive" : status;

  return `booking-card booking-card--${tone}`;
}

function getHint(booking: BookingResponse, now: number) {
  const start = getStartTime(booking);
  const end = getEndTime(booking);

  switch (booking.status) {
    case "pending":
      return booking.hold_expires_at
        ? `Pritam will respond before ${formatDate(
            booking.hold_expires_at
          )}, ${formatTime(booking.hold_expires_at)}`
        : "Waiting for Pritam to review your request.";

    case "confirmed": {
      if (end <= now) return "This meetup is done. Hope it went well!";
      if (start <= now) return "Happening right now";

      const diff = daysBetween(now, start);
      if (diff === 0) return `Today at ${formatTime(start)}`;
      if (diff === 1) return `Tomorrow at ${formatTime(start)}`;
      return `In ${diff} days, ${formatDate(start)}`;
    }

    case "rejected":
      return "Pritam couldn't make this slot. Try another time.";

    case "cancelled":
      return "This booking was cancelled.";


  }
}

function isUpcoming(booking: BookingResponse, now: number) {
  return booking.status === "confirmed" && getEndTime(booking) > now;
}

function isPast(booking: BookingResponse, now: number) {
  return (
    (booking.status === "confirmed" && getEndTime(booking) <= now) ||
    booking.status === "rejected" ||
    booking.status === "cancelled"
  );
}

function getTabBookings(
  bookings: BookingResponse[],
  tab: BookingTab,
  now: number
) {
  switch (tab) {
    case "upcoming":
      return bookings.filter((b) => isUpcoming(b, now));
    case "pending":
      return bookings.filter((b) => b.status === "pending");
    case "past":
      return bookings.filter((b) => isPast(b, now));
    case "all":
      return bookings;
  }
}

export default function UserBookings() {
  const [bookings, setBookings] = useState<BookingResponse[]>([]);
  const [activeTab, setActiveTab] = useState<BookingTab>("upcoming");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [now, setNow] = useState(() => Date.now());

  const loadBookings = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const data = await getMyBookings();
      setBookings(data);
    } catch (err) {
      console.error("Failed to load bookings:", err);
      setError("We couldn't load your bookings. Please try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadBookings();
  }, [loadBookings]);

  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 60_000);
    return () => window.clearInterval(timer);
  }, []);

  const visibleBookings = useMemo(() => {
    const list = [...getTabBookings(bookings, activeTab, now)];
    // Upcoming: soonest first. Everything else: newest first.
    return list.sort((a, b) =>
      activeTab === "upcoming"
        ? getStartTime(a) - getStartTime(b)
        : getStartTime(b) - getStartTime(a)
    );
  }, [bookings, activeTab, now]);

  const upcomingCount = bookings.filter((b) => isUpcoming(b, now)).length;
  const pendingCount = bookings.filter((b) => b.status === "pending").length;
  const pastCount = bookings.filter((b) => isPast(b, now)).length;

  return (
    <section className="user-bookings mx-auto max-w-3xl px-4 pt-8 sm:px-8 sm:pt-12">
      <header className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-neutral-500">
            Your activity
          </p>

          <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-5xl">
            My bookings<span className="text-neutral-400">.</span>
          </h1>

          <p className="mt-2 max-w-xl text-sm leading-6 text-neutral-600 sm:text-base">
            All your plans with Pritam, from new requests to past meetups.
          </p>
        </div>

        <button
          type="button"
          onClick={() => void loadBookings()}
          disabled={loading}
          aria-label="Refresh bookings"
          className="inline-flex shrink-0 items-center gap-2 rounded-full border border-neutral-200 bg-white px-3.5 py-2.5 text-sm font-medium transition hover:bg-neutral-100 disabled:opacity-50"
        >
          <RefreshCw size={15} className={loading ? "animate-spin" : ""} />
          <span className="hidden sm:inline">Refresh</span>
        </button>
      </header>

      <div className="mt-6 grid grid-cols-3 gap-3">
        <div className="booking-stat booking-stat--confirmed">
          <CalendarClock size={18} />
          <p className="booking-stat__value">{upcomingCount}</p>
          <p className="booking-stat__label">Upcoming</p>
        </div>

        <div className="booking-stat booking-stat--pending">
          <Clock3 size={18} />
          <p className="booking-stat__value">{pendingCount}</p>
          <p className="booking-stat__label">Pending</p>
        </div>

        <div className="booking-stat booking-stat--inactive">
          <CalendarDays size={18} />
          <p className="booking-stat__value">{pastCount}</p>
          <p className="booking-stat__label">Past & closed</p>
        </div>
      </div>

      <div
        className="booking-tabs mt-7 flex gap-2 overflow-x-auto pb-3"
        role="tablist"
      >
        {tabs.map((tab) => (
          <button
            key={tab.value}
            type="button"
            role="tab"
            aria-selected={activeTab === tab.value}
            onClick={() => setActiveTab(tab.value)}
            className={`shrink-0 rounded-full px-4 py-2.5 text-sm font-medium transition ${
              activeTab === tab.value
                ? "bg-neutral-900 text-white"
                : "bg-white text-neutral-600 hover:bg-neutral-100"
            }`}
          >
            {tab.label}
            {tab.value === "pending" && pendingCount > 0 && (
              <span
                className={`ml-2 rounded-full px-2 py-0.5 text-xs ${
                  activeTab === tab.value
                    ? "bg-white/20"
                    : "bg-amber-100 text-amber-800"
                }`}
              >
                {pendingCount}
              </span>
            )}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="mt-5 space-y-4" aria-live="polite">
          {[1, 2].map((item) => (
            <div
              key={item}
              className="h-44 animate-pulse rounded-2xl border border-neutral-200 bg-white"
            />
          ))}
        </div>
      ) : error ? (
        <div
          role="alert"
          className="mt-5 rounded-2xl border border-red-200 bg-red-50 p-6"
        >
          <p className="font-medium text-red-800">{error}</p>
          <button
            type="button"
            onClick={() => void loadBookings()}
            className="mt-3 text-sm font-semibold text-red-800 underline"
          >
            Try again
          </button>
        </div>
      ) : visibleBookings.length === 0 ? (
        <div className="mt-5 rounded-3xl border border-dashed border-neutral-300 bg-white px-6 py-14 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-neutral-100">
            <CalendarDays size={25} />
          </div>

          <h2 className="mt-5 text-xl font-semibold">
            {activeTab === "upcoming"
              ? "Nothing planned yet"
              : activeTab === "pending"
                ? "No pending requests"
                : activeTab === "past"
                  ? "No past bookings"
                  : "Your booking history starts here"}
          </h2>

          <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-neutral-500">
            {activeTab === "upcoming"
              ? "Find a time that works for you and plan your first meetup."
              : activeTab === "pending"
                ? "New requests waiting for approval will show up here."
                : activeTab === "past"
                  ? "Completed and closed bookings will appear here."
                  : "When you create a booking request, you'll find all its details here."}
          </p>

          {activeTab !== "pending" && activeTab !== "past" && (
            <Link
              to="/book-my-time/new"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-neutral-900 px-5 py-3 text-sm font-medium text-white transition hover:bg-neutral-700"
            >
              Create a booking <ArrowUpRight size={16} />
            </Link>
          )}
        </div>
      ) : (
        <div className="mt-5 space-y-4">
          {visibleBookings.map((booking) => (
            <article key={booking.id} className={getCardClass(booking.status)}>
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-xs font-medium tracking-wide text-neutral-500">
                    BOOKING #{booking.id}
                  </p>
                  <h2 className="mt-1.5 text-lg font-semibold">
                    {getMeetingLabel(booking.booking_type)}
                  </h2>
                </div>

                <span className={getStatusClass(booking.status)}>
                  {statusLabels[booking.status]}
                </span>
              </div>

              <p className="booking-hint">{getHint(booking, now)}</p>

              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div className="flex items-start gap-3">
                  <CalendarDays
                    size={19}
                    className="mt-0.5 shrink-0 text-neutral-500"
                  />
                  <div>
                    <p className="text-sm font-medium">
                      {formatDate(booking.requested_start_at)}
                    </p>
                    <p className="mt-1 text-sm text-neutral-500">
                      {formatTime(booking.requested_start_at)} –{" "}
                      {formatTime(getEndTime(booking))}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock3
                    size={19}
                    className="mt-0.5 shrink-0 text-neutral-500"
                  />
                  <div>
                    <p className="text-sm font-medium">
                      {booking.duration_minutes} minutes
                    </p>
                    <p className="mt-1 text-sm text-neutral-500">
                      {booking.request_type === "custom"
                        ? "Custom time request"
                        : "Selected time slot"}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 sm:col-span-2">
                  <MapPin
                    size={19}
                    className="mt-0.5 shrink-0 text-neutral-500"
                  />
                  <div>
                    <p className="text-sm font-medium">Meeting place</p>
                    <p className="mt-1 text-sm text-neutral-500">
                      {booking.location || "Location to be discussed"}
                    </p>
                  </div>
                </div>
              </div>

              {booking.message && (
                <div className="mt-4 rounded-xl bg-neutral-50 p-4">
                  <p className="text-xs font-medium tracking-wide text-neutral-500">
                    YOUR NOTE
                  </p>
                  <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-neutral-700">
                    {booking.message}
                  </p>
                </div>
              )}

              <div className="mt-4 flex justify-end border-t border-neutral-100 pt-4">
                <Link
                  to="/book-my-time/chat"
                  className="inline-flex items-center gap-2 rounded-full border border-neutral-200 px-4 py-2 text-sm font-medium transition hover:bg-neutral-50"
                >
                  <MessageCircle size={15} />
                  Chat with Pritam
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}