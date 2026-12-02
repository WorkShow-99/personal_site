import { useEffect, useMemo, useState } from "react";
import {
  createBooking,
  getAvailability,
} from "../../features/availability/availability";
import type {
  AvailabilityPeriod,
  MeetingDuration,
} from "../../features/availability/booking.types";

const DURATIONS: MeetingDuration[] = [30, 60, 120];

const pad = (value: number) => String(value).padStart(2, "0");

function monthKey(date: Date) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}`;
}

function localDateKey(date: Date) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

function dateTimeKey(date: Date, minutes: number) {
  return `${localDateKey(date)}T${pad(Math.floor(minutes / 60))}:${pad(minutes % 60)}:00+05:30`;
}

function formatTime(minutes: number) {
  const hour = Math.floor(minutes / 60);
  const minute = minutes % 60;

  return new Intl.DateTimeFormat("en-IN", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone: "Asia/Kolkata",
  }).format(new Date(`2000-01-01T${pad(hour)}:${pad(minute)}:00+05:30`));
}

function formatMonth(date: Date) {
  return new Intl.DateTimeFormat("en-IN", {
    month: "long",
    year: "numeric",
  }).format(date);
}

function overlaps(
  start: number,
  end: number,
  periodStart: number,
  periodEnd: number
) {
  return start < periodEnd && end > periodStart;
}

export function BookMyTime() {
  const [visibleMonth, setVisibleMonth] = useState(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  });

  const [periods, setPeriods] = useState<AvailabilityPeriod[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [selectedDate, setSelectedDate] = useState("");
  const [duration, setDuration] = useState<MeetingDuration>(60);
  const [selectedStart, setSelectedStart] = useState<number | null>(null);

  const [meetingType, setMeetingType] = useState<
    "coffee" | "walk" | "movie" | "chess" | "other"
  >("coffee");
  const [location, setLocation] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [bookingMessage, setBookingMessage] = useState("");

  useEffect(() => {
    let active = true;

    async function load() {
      setLoading(true);
      setError("");

      try {
        const data = await getAvailability(monthKey(visibleMonth));

        if (active) {
          setPeriods(data.filter((period) => !period.is_available));
        }
      } catch (err) {
        console.error("Unable to fetch availability:", err);

        if (active) {
          setError(
            "We couldn't load the calendar. Please try again."
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    void load();

    return () => {
      active = false;
    };
  }, [visibleMonth]);

  const todayKey = localDateKey(new Date());

  const days = useMemo(() => {
    const year = visibleMonth.getFullYear();
    const month = visibleMonth.getMonth();
    const firstWeekday = new Date(year, month, 1).getDay();
    const dayCount = new Date(year, month + 1, 0).getDate();

    return [
      ...Array.from({ length: firstWeekday }, () => null),
      ...Array.from({ length: dayCount }, (_, index) => index + 1),
    ];
  }, [visibleMonth]);

  const availableStarts = useMemo(() => {
    if (!selectedDate) return [];

    const [year, month, day] = selectedDate.split("-").map(Number);
    const selectedDay = new Date(year, month - 1, day);

    // Generate start times every 30 minutes, from 10 AM to 8 PM.
    // A meeting must finish by 8 PM.
    const starts: number[] = [];

    const busyRanges = periods.map((period) => ({
      start: new Date(period.start_at).getTime(),
      end: new Date(period.end_at).getTime(),
    }));

    for (let start = 10 * 60; start + duration <= 20 * 60; start += 30) {
      const startIso = dateTimeKey(selectedDay, start);
      const endIso = dateTimeKey(selectedDay, start + duration);
      const startMs = new Date(startIso).getTime();
      const endMs = new Date(endIso).getTime();

      if (startMs <= Date.now()) continue;

      const blocked = busyRanges.some((range) =>
        overlaps(startMs, endMs, range.start, range.end)
      );

      if (!blocked) starts.push(start);
    }

    return starts;
  }, [selectedDate, duration, periods]);

  async function handleBookingRequest() {
    if (!selectedDate || selectedStart === null) {
      setBookingMessage("Please select a date and time.");
      return;
    }

    setSubmitting(true);
    setBookingMessage("");

    try {
      const [year, month, day] = selectedDate.split("-").map(Number);
      const selectedDay = new Date(year, month - 1, day);

      const result = await createBooking({
        requested_start_at: dateTimeKey(selectedDay, selectedStart),
        duration_minutes: duration,
        booking_type: meetingType,
        location: location.trim() || null,
        message: message.trim() || null,
      });

      setBookingMessage(
        `Request submitted! Booking #${result.id} — ${result.status}.`
      );
      setSelectedStart(null);
      setLocation("");
      setMessage("");
    } catch (err: any) {
      console.error("Booking request failed:", err);

      setBookingMessage(
        err.response?.data?.detail ??
          "We couldn't submit your request. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  }

  function changeMonth(offset: number) {
    setVisibleMonth(
      (current) =>
        new Date(current.getFullYear(), current.getMonth() + offset, 1)
    );
    setSelectedDate("");
    setSelectedStart(null);
    setBookingMessage("");
  }

  return (
    <main className="min-h-screen bg-[#f7f7f5] px-4 py-12 text-neutral-900 sm:px-8">
      <div className="mx-auto max-w-5xl">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-neutral-500">
          Meet Pritam
        </p>

        <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-6xl">
          Let's make time.
        </h1>

        <p className="mt-4 max-w-xl text-neutral-600">
          Pick a day, choose how long you'd like to meet, and send a request.
        </p>

        <section className="mt-10 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-3xl border border-neutral-200 bg-white p-5 sm:p-7">
            <div className="flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => changeMonth(-1)}
                aria-label="Previous month"
                className="rounded-full border border-neutral-200 px-4 py-2 hover:bg-neutral-100"
              >
                ←
              </button>

              <h2 className="text-lg font-semibold">
                {formatMonth(visibleMonth)}
              </h2>

              <button
                type="button"
                onClick={() => changeMonth(1)}
                aria-label="Next month"
                className="rounded-full border border-neutral-200 px-4 py-2 hover:bg-neutral-100"
              >
                →
              </button>
            </div>

            <div className="mt-7 grid grid-cols-7 gap-2 text-center text-xs font-medium text-neutral-500">
              {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(
                (day) => (
                  <div key={day} className="py-2">
                    {day}
                  </div>
                )
              )}
            </div>

            <div className="mt-2 grid grid-cols-7 gap-2">
              {days.map((day, index) => {
                if (day === null) {
                  return <div key={`empty-${index}`} />;
                }

                const date = new Date(
                  visibleMonth.getFullYear(),
                  visibleMonth.getMonth(),
                  day
                );
                const key = localDateKey(date);
                const isPast = key < todayKey;
                const isSelected = selectedDate === key;

                return (
                  <button
                    key={key}
                    type="button"
                    disabled={isPast || loading}
                    onClick={() => {
                      setSelectedDate(key);
                      setSelectedStart(null);
                      setBookingMessage("");
                    }}
                    className={`aspect-square rounded-xl text-sm transition ${
                      isSelected
                        ? "bg-neutral-900 font-semibold text-white"
                        : isPast
                          ? "cursor-not-allowed text-neutral-300"
                          : "hover:bg-neutral-100"
                    }`}
                  >
                    {day}
                  </button>
                );
              })}
            </div>

            {loading && (
              <p className="mt-5 text-sm text-neutral-500">
                Loading busy periods...
              </p>
            )}

            {error && (
              <div className="mt-5 text-sm text-red-600" role="alert">
                {error}
                <button
                  type="button"
                  className="ml-2 underline"
                  onClick={() => setVisibleMonth(new Date(visibleMonth))}
                >
                  Retry
                </button>
              </div>
            )}

            <p className="mt-6 text-xs text-neutral-500">
              Standard booking hours: 10:00 AM–8:00 PM · India time
            </p>
          </div>

          <div className="rounded-3xl border border-neutral-200 bg-white p-5 sm:p-7">
            <h2 className="text-xl font-semibold">Your meetup</h2>

            {!selectedDate ? (
              <p className="mt-4 text-sm text-neutral-500">
                Select a date on the calendar to see available times.
              </p>
            ) : (
              <>
                <p className="mt-2 text-sm text-neutral-500">
                  Selected date: {selectedDate}
                </p>

                <label
                  htmlFor="duration"
                  className="mt-6 block text-sm font-medium"
                >
                  How long would you like to meet?
                </label>

                <select
                  id="duration"
                  value={duration}
                  onChange={(event) => {
                    setDuration(Number(event.target.value) as MeetingDuration);
                    setSelectedStart(null);
                  }}
                  className="mt-2 w-full rounded-xl border border-neutral-200 bg-white p-3"
                >
                  {DURATIONS.map((minutes) => (
                    <option key={minutes} value={minutes}>
                      {minutes} minutes
                    </option>
                  ))}
                </select>

                <h3 className="mt-6 text-sm font-medium">Available start times</h3>

                {availableStarts.length === 0 ? (
                  <p className="mt-3 text-sm text-neutral-500">
                    No start times fit this duration. Try another date or duration.
                  </p>
                ) : (
                  <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
                    {availableStarts.map((start) => (
                      <button
                        key={start}
                        type="button"
                        onClick={() => setSelectedStart(start)}
                        className={`rounded-xl border px-3 py-3 text-sm ${
                          selectedStart === start
                            ? "border-neutral-900 bg-neutral-900 text-white"
                            : "border-neutral-200 hover:border-neutral-500"
                        }`}
                      >
                        {formatTime(start)}
                      </button>
                    ))}
                  </div>
                )}

                <div className="mt-7 border-t border-neutral-100 pt-6">
                  <label
                    htmlFor="meetingType"
                    className="block text-sm font-medium"
                  >
                    Meeting type
                  </label>

                  <select
                    id="meetingType"
                    value={meetingType}
                    onChange={(event) =>
                      setMeetingType(
                        event.target.value as typeof meetingType
                      )
                    }
                    className="mt-2 w-full rounded-xl border border-neutral-200 bg-white p-3"
                  >
                    <option value="coffee">Coffee</option>
                    <option value="walk">Walk</option>
                    <option value="movie">Movie</option>
                    <option value="chess">Chess</option>
                    <option value="other">Other</option>
                  </select>

                  <label
                    htmlFor="location"
                    className="mt-5 block text-sm font-medium"
                  >
                    Meeting place
                  </label>

                  <input
                    id="location"
                    value={location}
                    onChange={(event) => setLocation(event.target.value)}
                    maxLength={255}
                    placeholder="Enter a proposed location"
                    className="mt-2 w-full rounded-xl border border-neutral-200 p-3 outline-none focus:border-neutral-500"
                  />

                  <label
                    htmlFor="message"
                    className="mt-5 block text-sm font-medium"
                  >
                    Note (optional)
                  </label>

                  <textarea
                    id="message"
                    value={message}
                    onChange={(event) => setMessage(event.target.value)}
                    maxLength={2000}
                    rows={3}
                    placeholder="Anything else I should know?"
                    className="mt-2 w-full resize-y rounded-xl border border-neutral-200 p-3 outline-none focus:border-neutral-500"
                  />

                  <button
                    type="button"
                    disabled={
                      selectedStart === null ||
                      submitting ||
                      loading ||
                      Boolean(error)
                    }
                    onClick={() => void handleBookingRequest()}
                    className="mt-6 w-full rounded-full bg-neutral-900 px-5 py-4 font-medium text-white transition hover:bg-neutral-700 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    {submitting ? "Sending request..." : "Request this meetup"}
                  </button>

                  {bookingMessage && (
                    <p
                      role="status"
                      className="mt-4 text-sm text-neutral-700"
                    >
                      {bookingMessage}
                    </p>
                  )}

                  <p className="mt-3 text-xs leading-5 text-neutral-500">
                    Your request is subject to availability and admin approval.
                    Pending requests hold the time for 24 hours.
                  </p>
                </div>
              </>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}