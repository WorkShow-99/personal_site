// src/components/HomeIntro/bookings/bookingFormat.ts  (replaces the previous version)
// Your backend validates booking dates in IST, so show and edit them in IST.

const IST_OFFSET_MS = 330 * 60 * 1000; // UTC+05:30, no DST

export function formatDateTime(value?: string | null): string {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleString("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Kolkata",
  });
}

export function capitalize(text: string): string {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

// ISO string -> "YYYY-MM-DDTHH:mm" in IST, for <input type="datetime-local">.
export function toIstInputValue(iso?: string | null): string {
  if (!iso) return "";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  return new Date(date.getTime() + IST_OFFSET_MS).toISOString().slice(0, 16);
}

// "YYYY-MM-DDTHH:mm" (IST) -> ISO string with offset the backend can parse.
export function fromIstInputValue(value: string): string {
  return `${value}:00+05:30`;
}

export function nowIstInputValue(): string {
  return toIstInputValue(new Date().toISOString());
}