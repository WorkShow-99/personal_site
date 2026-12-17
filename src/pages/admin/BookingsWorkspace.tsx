// src/admin/components/bookings/BookingsWorkspace.tsx
// Owns the selected booking filter. The tab row is only visible here.
import { useCallback, useEffect, useState } from "react";

import { fetchOverview } from "../../services/adminService";
import type { AdminOverview, BookingFilter } from "../../features/auth/type";
import BookingTabs from "../../components/HomeIntro/bookings/BookingTabs";
import BookingList from "../../components/HomeIntro/bookings/BookingList";

function countFor(
  overview: AdminOverview | null,
  filter: BookingFilter
): number | undefined {
  if (!overview) return undefined;
  const map: Record<BookingFilter, number> = {
  all: overview.total_bookings,
  pending: overview.pending_bookings,
  confirmed: overview.confirmed_bookings,
  rejected: overview.rejected_bookings,
  cancelled: overview.cancelled_bookings,
  expired: overview.expired_bookings,
  done: overview.done_bookings,
};
  return map[filter];
}

function BookingsWorkspace() {
  const [filter, setFilter] = useState<BookingFilter>("all");
  const [overview, setOverview] = useState<AdminOverview | null>(null);


  // inside the component:
const loadOverview = useCallback(() => {
  fetchOverview().then(setOverview).catch(() => setOverview(null));
}, []);
useEffect(() => { loadOverview(); }, [loadOverview]);


  useEffect(() => {
    fetchOverview()
      .then(setOverview)
      .catch(() => setOverview(null)); // counts are optional; tabs still work
  }, []);

  return (
    <section>
      <header className="adm-page-header">
        <h1>Bookings</h1>
        <p>Review and manage booking requests.</p>
      </header>

      <BookingTabs
        active={filter}
        onChange={setFilter}
        getCount={(f) => countFor(overview, f)}
      />

      {/* Future: search, date range and sorting controls go here,
          and are passed to BookingList alongside `filter`. */}
      {/* <BookingList filter={filter} /> */}
      <BookingList filter={filter} onChanged={loadOverview} />
    </section>
  );
}

export default BookingsWorkspace;