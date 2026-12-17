// src/admin/components/AdminNavigation.tsx
import type { ReactNode } from "react";
import type { AdminSection } from "../features/auth/type";

interface Props {
  active: AdminSection;
  onChange: (section: AdminSection) => void;
}

const svg = (d: ReactNode) => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {d}
  </svg>
);

// Add a new admin tool = add one entry here + one case in AdminDashboard.
const ITEMS: { id: AdminSection; label: string; icon: ReactNode }[] = [
  {
    id: "bookings",
    label: "Bookings",
    icon: svg(
      <>
        <rect x="3" y="4" width="18" height="18" rx="2" />
        <path d="M16 2v4M8 2v4M3 10h18" />
      </>
    ),
  },
  {
    id: "users",
    label: "Users",
    icon: svg(
      <>
        <path d="M17 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2" />
        <circle cx="10" cy="7" r="4" />
        <path d="M21 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
      </>
    ),
  },
  {
    id: "chats",
    label: "Chats",
    icon: svg(<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />),
  },
];

function AdminNavigation({ active, onChange }: Props) {
  return (
    <nav className="adm-nav" role="tablist" aria-label="Admin sections">
      {ITEMS.map((item) => (
        <button
          key={item.id}
          role="tab"
          aria-selected={active === item.id}
          className={`adm-nav-item ${active === item.id ? "is-active" : ""}`}
          onClick={() => onChange(item.id)}
        >
          {item.icon}
          <span>{item.label}</span>
        </button>
      ))}
    </nav>
  );
}

export default AdminNavigation;