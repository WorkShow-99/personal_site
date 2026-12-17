

import {
  type ReactNode,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type FormEvent,
} from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUpRight,
  CalendarDays,
  Check,
  MessageCircle,
  Send,
} from "lucide-react";
import "./Contact.css";

gsap.registerPlugin(ScrollTrigger);

/* ------------------------------------------------------------------
   EDIT THESE: leave a value as "" to hide that row.
------------------------------------------------------------------- */
const CONTACT = {
  email: "hello@pritambook.in", // TODO: replace with your real email
  phone: "", // e.g. "+91 98765 43210"
  whatsapp: "", // e.g. "https://wa.me/919876543210"
};

const HEADLINE_FIRST = ["LET'S", "bild"];
const DROP_WORD = "SOMETHING"; // these letters fall in one by one

const TOPICS = [
  "Just saying hi",
  "A job / hiring",
  "A freelance project",
  "Collaborate on an idea",
  "Meet up / hang out",
];

const MAX_MESSAGE = 500;

export type ContactFormData = {
  name: string;
  email: string;
  topic: string;
  message: string;
};

interface ContactProps {
  id?: string;
  /** Open your booking flow (falls back to #book). */
  onBook?: () => void;
  /** Open your chat (falls back to #chat). */
  onChat?: () => void;
  /**
   * Send the form to your backend. Until FastAPI is ready, leaving this out
   * opens the visitor's email app with the message pre-filled (mailto).
   */
  onSubmit?: (data: ContactFormData) => Promise<void> | void;
  /** Small links under the section, e.g. GitHub / LinkedIn / Instagram. */
  socials?: { label: string; href: string }[];
  /** Image of the character that peeks over the form card. */
  characterSrc?: string;
}

type PathProps = {
  onClick?: () => void;
  href: string;
  icon: ReactNode;
  title: string;
  sub: string;
  variant: "book" | "chat";
};

/** Big "path" button: a <button> when a handler is passed, else an anchor. */
function Path({ onClick, href, icon, title, sub, variant }: PathProps) {
  const inner = (
    <>
      <span className="contact__path-icon">{icon}</span>
      <span className="contact__path-text">
        <strong>{title}</strong>
        <small>{sub}</small>
      </span>
      <ArrowUpRight className="contact__path-arrow" size={22} aria-hidden="true" />
    </>
  );
  const cls = `contact__path contact__path--${variant}`;
  return onClick ? (
    <button type="button" className={cls} onClick={onClick}>
      {inner}
    </button>
  ) : (
    <a className={cls} href={href}>
      {inner}
    </a>
  );
}

export default function Contact({
  id = "contact",
  onBook,
  onChat,
  onSubmit,
  socials = [],
  characterSrc = "/images/Thanks.png",
}: ContactProps) {
  const rootRef = useRef<HTMLElement>(null);
  const copyLabelRef = useRef<HTMLSpanElement>(null);
  const sentRef = useRef<HTMLDivElement>(null);

  const [copied, setCopied] = useState(false);
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [charOk, setCharOk] = useState(true);

  /* ---------------------------- GSAP ---------------------------- */
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const q = <T extends HTMLElement>(sel: string) =>
          gsap.utils.toArray<T>(sel, root);

        // 1) headline: first words rise, then SOMETHING's letters fall in
        const words = q(".contact__word:not(.contact__word--drop)");
        const letters = q(".contact__letter");
        const head = root.querySelector(".contact__headline");

        gsap.from(words, {
          yPercent: 60,
          opacity: 0,
          duration: 0.9,
          stagger: 0.1,
          ease: "power4.out",
          scrollTrigger: {
            trigger: head,
            start: "top 80%",
            toggleActions: "play none none reset",
          },
        });

        gsap.from(letters, {
          y: () => -gsap.utils.random(280, 560),
          rotation: () => gsap.utils.random(-55, 55),
          opacity: 0,
          duration: 1.15,
          stagger: { each: 0.065, from: "start" },
          ease: "bounce.out",
          delay: 0.25,
          scrollTrigger: {
            trigger: head,
            start: "top 80%",
            toggleActions: "play none none reset",
          },
        });

        // 2) eyebrow + email row
        gsap.from(q(".contact__eyebrow, .contact__mail > *"), {
          y: 24,
          opacity: 0,
          duration: 0.7,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".contact__mail",
            start: "top 90%",
            toggleActions: "play none none reset",
          },
        });

        // 3) the two cards slide in from opposite sides
        const panelsTrigger = {
          trigger: ".contact__panels",
          start: "top 82%",
          toggleActions: "play none none reset",
        };
        gsap.from(".contact__card--call", {
          x: -60,
          y: 30,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: panelsTrigger,
        });
        gsap.from(".contact__card--form", {
          x: 60,
          y: 30,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: panelsTrigger,
        });
        gsap.from(q(".contact__path, .contact__row"), {
          y: 20,
          opacity: 0,
          duration: 0.6,
          stagger: 0.08,
          delay: 0.35,
          ease: "power3.out",
          scrollTrigger: panelsTrigger,
        });
        gsap.from(".contact__or", {
          scale: 0.3,
          opacity: 0,
          duration: 0.6,
          delay: 0.5,
          ease: "back.out(2.4)",
          scrollTrigger: panelsTrigger,
        });

        // 4) corner brackets snap in, character slides in and gently floats
        gsap.from(q(".contact__corner"), {
          scale: 0,
          opacity: 0,
          duration: 0.5,
          stagger: 0.08,
          delay: 0.5,
          ease: "back.out(3)",
          scrollTrigger: panelsTrigger,
        });

        const char = root.querySelector<HTMLElement>(".contact__char");
        if (char) {
          gsap.from(char, {
            x: 120,
            rotation: 10,
            opacity: 0,
            duration: 1,
            delay: 0.7,
            ease: "power3.out",
            scrollTrigger: panelsTrigger,
          });
          gsap.to(char, {
            y: -8,
            duration: 2.4,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          });
        }

        // 5) scroll rail: the dot travels down the line as you pass the section
        const rail = root.querySelector<HTMLElement>(".contact__rail");
        const dot = root.querySelector<HTMLElement>(".contact__rail-dot");
        if (rail && dot) {
          gsap.fromTo(
            dot,
            { y: 0 },
            {
              y: () => rail.offsetHeight - dot.offsetHeight,
              ease: "none",
              scrollTrigger: {
                trigger: root,
                start: "top bottom",
                end: "bottom bottom",
                scrub: 0.5,
                invalidateOnRefresh: true,
              },
            }
          );
        }
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  /* "Copy email" label roll */
  useEffect(() => {
    if (!copyLabelRef.current) return;
    gsap.fromTo(
      copyLabelRef.current,
      { yPercent: 100, opacity: 0 },
      { yPercent: 0, opacity: 1, duration: 0.35, ease: "power3.out" }
    );
  }, [copied]);

  /* success state pop */
  useEffect(() => {
    if (status !== "sent" || !sentRef.current) return;
    const el = sentRef.current;
    gsap
      .timeline()
      .from(el, { opacity: 0, y: 20, duration: 0.4, ease: "power3.out" })
      .from(
        el.querySelector(".contact__sent-badge"),
        { scale: 0, rotation: -40, duration: 0.6, ease: "back.out(2.6)" },
        0.1
      )
      .from(
        el.querySelectorAll("h3, p, button"),
        { y: 16, opacity: 0, duration: 0.45, stagger: 0.08, ease: "power3.out" },
        0.3
      );
  }, [status]);

  /* --------------------------- handlers -------------------------- */
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = CONTACT.email;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const data: ContactFormData = {
      name: String(f.get("name") ?? ""),
      email: String(f.get("email") ?? ""),
      topic: String(f.get("topic") ?? ""),
      message: String(f.get("message") ?? ""),
    };

    setStatus("sending");
    try {
      if (onSubmit) {
        await onSubmit(data);
      } else {
        const subject = encodeURIComponent(`${data.topic} — ${data.name}`);
        const body = encodeURIComponent(
          `${data.message}\n\n— ${data.name} (${data.email})`
        );
        window.location.href = `mailto:${CONTACT.email}?subject=${subject}&body=${body}`;
      }
      setStatus("sent");
    } catch {
      setStatus("idle");
    }
  };

  const reset = () => {
    setStatus("idle");
    setMessage("");
  };

  /* ---------------------------- render --------------------------- */
  return (
    <section ref={rootRef} id={id} className="contact" aria-labelledby="contact-title">
      <div className="contact__rail" aria-hidden="true">
        <span className="contact__rail-dot" />
        <span className="contact__rail-label">Contact</span>
      </div>

      <div className="contact__inner">
        <p className="contact__eyebrow">Contact · Say hello</p>

        <h2 id="contact-title" className="contact__headline">
          <span className="contact__sr">Let&apos;s make something</span>
          {HEADLINE_FIRST.map((w) => (
            <span key={w} className="contact__word" aria-hidden="true">
              {w}
            </span>
          ))}
          <span className="contact__word contact__word--drop" aria-hidden="true">
            {DROP_WORD.split("").map((ch, i) => (
              <span key={i} className="contact__letter">
                {ch}
              </span>
            ))}
          </span>
        </h2>

        <div className="contact__mail">
          <a className="contact__mail-link" href={`mailto:${CONTACT.email}`}>
            {CONTACT.email}
          </a>
          <button type="button" className="contact__copy" onClick={copyEmail}>
            <span className="contact__copy-mask">
              <span ref={copyLabelRef} className="contact__copy-label">
                {copied ? "Copied ✓" : "Copy email"}
              </span>
            </span>
          </button>
          <span className="contact__sr" aria-live="polite">
            {copied ? "Email copied to clipboard" : ""}
          </span>
        </div>

        <div className="contact__panels">
          {/* ---------- Left: talk to me ---------- */}
          <article className="contact__card contact__card--call">
            <h3 className="contact__title">
              Prefer to talk? <em>let&apos;s meet.</em>
            </h3>
            <p className="contact__copytext">
              Coffee, a walk, a chess game or a quick call. Pick what suits you
              and we&apos;ll find a time, or just say hi in the chat.
            </p>

            <div className="contact__paths">
              <Path
                onClick={onBook}
                href="/book-my-time"
                variant="book"
                icon={<CalendarDays size={20} aria-hidden="true" />}
                title="Book My Time"
                sub="Pick an activity & a slot"
              />
              <Path
                onClick={onChat}
                href="/chat-with-me"
                variant="chat"
                icon={<MessageCircle size={20} aria-hidden="true" />}
                title="Chat With Me"
                sub="Quick questions, in real time"
              />
            </div>

            <ul className="contact__rows">
              <li className="contact__row">
                <span className="contact__label">Email</span>
                <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
              </li>
              {CONTACT.phone && (
                <li className="contact__row">
                  <span className="contact__label">Phone</span>
                  <a href={`tel:${CONTACT.phone.replace(/\s/g, "")}`}>{CONTACT.phone}</a>
                </li>
              )}
              {CONTACT.whatsapp && (
                <li className="contact__row">
                  <span className="contact__label">WhatsApp</span>
                  <a href={CONTACT.whatsapp} target="_blank" rel="noreferrer">
                    Send a WhatsApp
                  </a>
                </li>
              )}
            </ul>
          </article>

          <div className="contact__or" aria-hidden="true">
            <span>OR</span>
          </div>

          {/* ---------- Right: leave a note ---------- */}
          <div className="contact__card contact__card--form">
            <span className="contact__corner contact__corner--tl" aria-hidden="true" />
            <span className="contact__corner contact__corner--tr" aria-hidden="true" />
            <span className="contact__corner contact__corner--bl" aria-hidden="true" />
            <span className="contact__corner contact__corner--br" aria-hidden="true" />

            {charOk && (
              <img
                className="contact__char"
                src={characterSrc}
                alt=""
                aria-hidden="true"
                loading="lazy"
                onError={() => setCharOk(false)}
              />
            )}

            {status === "sent" ? (
              <div ref={sentRef} className="contact__sent" role="status">
                <span className="contact__sent-badge">
                  <Check size={30} aria-hidden="true" />
                </span>
                <h3 className="contact__title">
                  Almost there <em>thank you!</em>
                </h3>
                <p className="contact__copytext">
                  Your email app should have opened with the message ready. Send
                  it from there and I&apos;ll get back to you.
                </p>
                <button type="button" className="contact__submit" onClick={reset}>
                  Write another
                </button>
              </div>
            ) : (
              <form className="contact__form" onSubmit={handleSubmit}>
                <h3 className="contact__title contact__title--small">
                  Leave a note <em>I read every one.</em>
                </h3>

                <label className="contact__field">
                  <span className="contact__label">Name *</span>
                  <input name="name" type="text" required autoComplete="name" placeholder="Your name" />
                </label>

                <label className="contact__field">
                  <span className="contact__label">Email *</span>
                  <input name="email" type="email" required autoComplete="email" placeholder="you@company.com" />
                </label>

                <label className="contact__field">
                  <span className="contact__label">I&apos;d like to talk about</span>
                  <select name="topic" defaultValue={TOPICS[0]}>
                    {TOPICS.map((t) => (
                      <option key={t}>{t}</option>
                    ))}
                  </select>
                </label>

                <label className="contact__field">
                  <span className="contact__label">
                    Message *
                    <span className="contact__count">
                      {message.length}/{MAX_MESSAGE}
                    </span>
                  </span>
                  <textarea
                    name="message"
                    required
                    rows={3}
                    maxLength={MAX_MESSAGE}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me what's on your mind…"
                  />
                </label>

                <button type="submit" className="contact__submit" disabled={status === "sending"}>
                  {status === "sending" ? "Sending…" : "Send message"}
                  <Send size={16} aria-hidden="true" />
                </button>
              </form>
            )}
          </div>
        </div>

        <ul className="contact__links">
          {socials.map((s) => (
            <li key={s.href}>
              <a href={s.href} target="_blank" rel="noreferrer">
                {s.label}
              </a>
            </li>
          ))}
          <li>© {new Date().getFullYear()} Pritam Kumar</li>
        </ul>
      </div>
    </section>
  );
}
