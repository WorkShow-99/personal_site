import { forwardRef } from "react";
import { ArrowUpRight, MessageCircle, RotateCcw } from "lucide-react";
import "./journeyChrome.css";

export type DockLink = { label: string; href: string };

export const DEFAULT_DOCK_LINKS: DockLink[] = [
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Updates", href: "#updates" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

interface JourneyEndNavProps {
  links?: DockLink[];
  /** "Let's Chat" — open your chat UI. Falls back to an #chat anchor. */
  onChat?: () => void;
  /** "Book My Time" — open your booking flow. Falls back to a #book anchor. */
  onBook?: () => void;
  /** Scroll back to the start of the route. */
  onReplay?: () => void;
}

/**
 * Presentational only. It renders hidden; RouteScrollMap's GSAP code
 * (see "END-OF-ROUTE DOCK") reveals it when the route finishes.
 * Animation hooks are the `journey-dock__*` class names.
 */
const JourneyEndNav = forwardRef<HTMLElement, JourneyEndNavProps>(
  function JourneyEndNav(
    { links = DEFAULT_DOCK_LINKS, onChat, onBook, onReplay },
    ref
  ) {
    return (
      <nav ref={ref} className="journey-dock" aria-label="Continue exploring">
        <div className="journey-dock__burst" aria-hidden="true" />

        <div className="journey-dock__intro">
          <span className="journey-dock__eyebrow">Route complete</span>
          <span className="journey-dock__title">Where to next?</span>
        </div>

        <ul className="journey-dock__links">
          {links.map((l) => (
            <li key={l.href}>
              <a className="journey-dock__link" href={l.href}>
                {l.label}
              </a>
            </li>
          ))}
          {onReplay && (
            <li>
              <button
                type="button"
                className="journey-dock__link journey-dock__link--ghost"
                onClick={onReplay}
              >
                <RotateCcw size={14} aria-hidden="true" /> Replay
              </button>
            </li>
          )}
        </ul>

        <div className="journey-dock__actions">
          {onChat ? (
            <button
              type="button"
              className="journey-dock__btn journey-dock__btn--chat"
              onClick={onChat}
            >
              <MessageCircle size={16} aria-hidden="true" /> Let&apos;s Chat
            </button>
          ) : (
            <a
              href="#chat"
              className="journey-dock__btn journey-dock__btn--chat"
            >
              <MessageCircle size={16} aria-hidden="true" /> Let&apos;s Chat
            </a>
          )}

          {onBook ? (
            <button
              type="button"
              className="journey-dock__btn journey-dock__btn--book"
              onClick={onBook}
            >
              Book My Time <ArrowUpRight size={16} aria-hidden="true" />
            </button>
          ) : (
            <a
              href="#book"
              className="journey-dock__btn journey-dock__btn--book"
            >
              Book My Time <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          )}
        </div>
      </nav>
    );
  }
);

export default JourneyEndNav;