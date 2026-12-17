// src/admin/components/bookings/BookingTabs.tsx
import type { BookingFilter } from "../../../features/auth/type";

interface Props {
  active: BookingFilter;
  onChange: (filter: BookingFilter) => void;
  getCount?: (filter: BookingFilter) => number | undefined;
}

const TABS: { id: BookingFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "pending", label: "Pending" },
  { id: "confirmed", label: "Confirmed" },
  { id: "rejected", label: "Rejected" },
  { id: "cancelled", label: "Cancelled" },
  { id: "done", label: "Done" },
  { id: "expired", label: "Expired" },
];

function BookingTabs({ active, onChange, getCount }: Props) {
  return (
    <div className="adm-tabs" role="tablist" aria-label="Booking status">
      {TABS.map((tab) => {
        const count = getCount?.(tab.id);
        return (
          <button
            key={tab.id}
            role="tab"
            aria-selected={active === tab.id}
            className={`adm-tab ${active === tab.id ? "is-active" : ""}`}
            onClick={() => onChange(tab.id)}
          >
            {tab.label}
            {count !== undefined && <span className="adm-tab-count">{count}</span>}
          </button>
        );
      })}
    </div>
  );
}

export default BookingTabs;