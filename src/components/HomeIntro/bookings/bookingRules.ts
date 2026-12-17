import type {
  AdminBooking,
  EditableBookingStatus,
} from "../../../features/auth/type";

const isFuture = (b: AdminBooking) =>
  new Date(b.requested_start_at).getTime() > Date.now();

// export function getAllowedTransitions(b: AdminBooking): EditableBookingStatus[] {
//   if (Array.isArray(b.allowed_transitions)) return b.allowed_transitions;

//   const future = isFuture(b);
//   switch (b.status) {
//     case "pending":
//       return future ? ["confirmed", "rejected"] : [];
//     case "rejected":
//       return future ? ["pending", "confirmed"] : [];
//     case "confirmed":
//       return future ? ["cancelled"] : ["done"];
//     default:
//       return [];
//   }
// }

export function getAllowedTransitions(b: AdminBooking): EditableBookingStatus[] {
  if (Array.isArray(b.allowed_transitions)) return b.allowed_transitions;
  const future = isFuture(b);
  switch (b.status) {
    case "pending":   return future ? ["confirmed", "rejected"] : [];
    case "rejected":
    case "cancelled": return future ? ["pending", "confirmed"] : [];
    case "confirmed": return future ? ["rejected", "cancelled"] : ["done", "cancelled"];
    default:          return [];
  }
}

// export function getCanEditDetails(b: AdminBooking): boolean {
//   if (typeof b.can_edit_details === "boolean") return b.can_edit_details;
//   return ["pending", "rejected", "confirmed"].includes(b.status) && isFuture(b);
// }

export function getCanEditDetails(b: AdminBooking): boolean {
  if (typeof b.can_edit_details === "boolean") return b.can_edit_details;
  return ["pending", "rejected", "confirmed", "cancelled"].includes(b.status) && isFuture(b);
}

export function getLockReason(b: AdminBooking): string {
  if (b.edit_lock_reason) return b.edit_lock_reason;
  if (["cancelled", "expired", "over", "done"].includes(b.status)) {
    return `${b.status.charAt(0).toUpperCase() + b.status.slice(1)} bookings can no longer be edited.`;
  }
  return "The scheduled time has passed, so this booking can no longer be edited.";
}