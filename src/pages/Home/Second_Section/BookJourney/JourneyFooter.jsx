import { forwardRef } from "react";
import { ArrowUpRight, ArrowUp, MessageCircle } from "lucide-react";
import "./journeyChrome.css";

const DEFAULT_EXPLORE = [
  { label: "Projects", href: "/projects" },
  { label: "Skills", href: "/skills" },
  { label: "Updates", href: "/updates" },
  { label: "About", href: "/about" },
];

function Item({ link }) {
  return (
    <li>
      {link.onClick ? (
        <button type="button" className="journey-footer__link" onClick={link.onClick}>
          {link.label}
        </button>
      ) : (
        <a className="journey-footer__link" href={link.href ?? "#"}>
          {link.label}
        </a>
      )}
    </li>
  );
}

/**
 * Presentational only. It renders hidden; RouteScrollMap's GSAP code
 * (see "END-OF-ROUTE FOOTER") slides it up when the route finishes.
 * Animation hooks are the `journey-footer__*` class names.
 */
const JourneyFooter = forwardRef(
  function JourneyFooter(
    { onChat, onBook, onReplay, explore = DEFAULT_EXPLORE, socials = [] },
    ref
  ) {
    const connect = [
      { label: "Contact", href: "/contact" },
      onChat ? { label: "Chat With Me", onClick: onChat } : { label: "Chat With Me", href: "/chat-with-me" },
      onBook ? { label: "Book My Time", onClick: onBook } : { label: "Book My Time", href: "/book-my-time" },
    ];
    const journey = [
      ...(onReplay ? [{ label: "Replay the route", onClick: onReplay }] : []),
      {
        label: "Back to top",
        onClick: () => window.scrollTo({ top: 0, behavior: "smooth" }),
      },
    ];

    return (
      <footer ref={ref} className="journey-footer" data-open="false">
        <div className="journey-footer__burst" aria-hidden="true" />

        <div className="journey-footer__top">
          <div className="journey-footer__lead">
            {/* <span className="journey-footer__eyebrow">Route complete · 07 / 07</span> */}

            <h2 className="journey-footer__headline">
              <span className="journey-footer__line"><span>Let&apos;s make</span></span>{" "}
              <span className="journey-footer__line"><span>something</span></span>{" "}
              <span className="journey-footer__line">
                <span>
                  <em>Great.</em>
                </span>
              </span>
            </h2>

            <div className="journey-footer__actions">
              {onBook ? (
                <button type="button" className="journey-footer__btn journey-footer__btn--book" onClick={onBook}>
                  Book My Time <ArrowUpRight size={18} aria-hidden="true" />
                </button>
              ) : (
                <a href="/book-my-time" className="journey-footer__btn journey-footer__btn--book">
                  Book My Time <ArrowUpRight size={18} aria-hidden="true" />
                </a>
              )}
              {onChat ? (
                <button type="button" className="journey-footer__btn journey-footer__btn--chat" onClick={onChat}>
                  <MessageCircle size={17} aria-hidden="true" /> Let&apos;s Chat
                </button>
              ) : (
                <a href="/chat-with-me" className="journey-footer__btn journey-footer__btn--chat">
                  <MessageCircle size={17} aria-hidden="true" /> Let&apos;s Chat
                </a>
              )}
            </div>
          </div>

          <nav className="journey-footer__cols" aria-label="Footer">
            <div className="journey-footer__col">
              <h3>Explore</h3>
              <ul>{explore.map((l) => <Item key={l.label} link={l} />)}</ul>
            </div>
            <div className="journey-footer__col">
              <h3>Connect</h3>
              <ul>{connect.map((l) => <Item key={l.label} link={l} />)}</ul>
            </div>
            <div className="journey-footer__col">
              <h3>Journey</h3>
              <ul>
                {journey.map((l) => <Item key={l.label} link={l} />)}
                {socials.map((l) => <Item key={l.label} link={l} />)}
              </ul>
            </div>
          </nav>
        </div>

        <div className="journey-footer__bottom">
          <span>© {new Date().getFullYear()} Pritam Kumar</span>
          <span className="journey-footer__domain">pritambook.in</span>
          <button
            type="button"
            className="journey-footer__top-btn"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            Top <ArrowUp size={14} aria-hidden="true" />
          </button>
        </div>
      </footer>
    );
  }
);

export default JourneyFooter;