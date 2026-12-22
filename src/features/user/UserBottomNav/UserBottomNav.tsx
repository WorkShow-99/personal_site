import { NavLink } from "react-router-dom";
import { CalendarClock, CalendarPlus,House, MessageCircle } from "lucide-react";
import "./UserBottomNav.css";

// Add or remove items here; the bar resizes itself.
const ITEMS = [
      { to: "/", label: "Home", Icon: House },

  { to: "/book-my-time/bookings", label: "Bookings", Icon: CalendarClock },
  
  { to: "/book-my-time/new", label: "New booking", Icon: CalendarPlus },

  { to: "/book-my-time/chat", label: "Chat", Icon: MessageCircle },
];

export default function UserBottomNav() {
  return (
    <nav className="ubn" aria-label="User navigation">
      {ITEMS.map(({ to, label, Icon }) => (
        <NavLink
          key={to}
          to={to}
          end
          className={({ isActive }) =>
            `ubn__item${isActive ? " is-active" : ""}`
          }
        >
          <Icon className="ubn__icon" size={22} strokeWidth={2} aria-hidden="true" />

          {/* Collapsed to nothing, opens on the active or hovered item */}
          <span className="ubn__label-wrap">
            <span className="ubn__label-clip">
              <span className="ubn__label">{label}</span>
            </span>
          </span>
        </NavLink>
      ))}
    </nav>
  );
}