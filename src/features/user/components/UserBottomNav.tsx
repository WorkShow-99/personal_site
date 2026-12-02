import { NavLink } from "react-router-dom";
import { CalendarClock, MessageCircle, Plus } from "lucide-react";
import "./UserBottomNav.css";

const RING_TEXT = "BOOK NEW APPOINTMENT • BOOK NEW APPOINTMENT • ";

export default function UserBottomNav() {
  return (
    <nav className="ubn" aria-label="User navigation">
      <NavLink
        to="/book-my-time/bookings"
        end
        aria-label="Bookings"
        className={({ isActive }) =>
          `ubn__item ${isActive ? "is-active" : ""}`
        }
      >
        <CalendarClock size={22} />
        <span className="ubn__label">Bookings</span>
      </NavLink>

      <NavLink
        to="/book-my-time/new"
        end
        aria-label="Book new appointment"
        className="ubn__fab"
      >
        <svg
          className="ubn__ring"
          viewBox="0 0 100 100"
          aria-hidden="true"
          focusable="false"
        >
          <defs>
            <path
              id="ubn-circle-path"
              d="M 50,50 m -38,0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0"
            />
          </defs>
          <text className="ubn__ring-text">
            <textPath
              href="#ubn-circle-path"
              textLength="234"
              lengthAdjust="spacing"
            >
              {RING_TEXT}
            </textPath>
          </text>
        </svg>
        <span className="ubn__core">
          <Plus size={30} strokeWidth={2.6} />
        </span>
      </NavLink>

      <NavLink
        to="/book-my-time/chat"
        end
        aria-label="Chat"
        className={({ isActive }) =>
          `ubn__item ${isActive ? "is-active" : ""}`
        }
      >
        <MessageCircle size={22} />
        <span className="ubn__label">Chat</span>
      </NavLink>
    </nav>
  );
}