import { useEffect, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

/* Edit these to match the pages your site really has. */
const HELPFUL_LINKS = [
  // { to: "/dashboard", label: "Dashboard", hint: "Pick up where you left off." },
  { to: "/login", label: "Log in", hint: "Sign in with your Google account." },
];

export default function NotFound() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const pageRef = useRef<HTMLElement>(null);

  // react-router stores the history position here; > 0 means there is a page to go back to.
  const canGoBack =
    ((window.history.state as { idx?: number } | null)?.idx ?? 0) > 0;

  useEffect(() => {
    const previous = document.title;
    document.title = "Page not found";
    return () => {
      document.title = previous;
    };
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Text arrives
        gsap.from(".nf-text > *", {
          y: 16,
          opacity: 0,
          duration: 0.6,
          ease: "power3.out",
          stagger: 0.08,
        });

        // Question marks float
        gsap.to(".nf-qmark", {
          y: -7,
          rotation: "+=6",
          duration: 1.6,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
          stagger: { each: 0.35, from: "random" },
        });

        // Thought clouds breathe
        gsap.to(".nf-cloud-big", {
          scale: 1.04,
          transformOrigin: "50% 50%",
          duration: 2.6,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
        });
        gsap.to(".nf-cloud-small", {
          scale: 1.06,
          transformOrigin: "50% 50%",
          duration: 3.2,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
        });

        // Magnet sways a little
        gsap.to(".nf-magnet", {
          rotation: 1.6,
          transformOrigin: "50% 100%",
          duration: 2.4,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
        });

        // Scratches its head now and then
        gsap
          .timeline({ repeat: -1, repeatDelay: 2.4 })
          .to(".nf-arm", {
            rotation: 6,
            transformOrigin: "56% 100%",
            duration: 0.18,
            ease: "sine.inOut",
            yoyo: true,
            repeat: 5,
          });

        // Pupils look toward the mouse
        const eyes = gsap.utils.toArray<SVGCircleElement>(".nf-eye");
        const pupils = gsap.utils.toArray<SVGCircleElement>(".nf-pupil");
        const moveX = pupils.map((p) => gsap.quickTo(p, "x", { duration: 0.35 }));
        const moveY = pupils.map((p) => gsap.quickTo(p, "y", { duration: 0.35 }));

        const onMove = (e: PointerEvent) => {
          eyes.forEach((eye, i) => {
            const r = eye.getBoundingClientRect();
            const dx = e.clientX - (r.left + r.width / 2);
            const dy = e.clientY - (r.top + r.height / 2);
            const d = Math.hypot(dx, dy) || 1;
            const reach = Math.min(1, d / 220) * 4.5;
            moveX[i]((dx / d) * reach);
            moveY[i]((dy / d) * reach);
          });
        };

        window.addEventListener("pointermove", onMove);
        return () => window.removeEventListener("pointermove", onMove);
      });

      return () => mm.revert();
    },
    { scope: pageRef }
  );

  return (
    <main
      ref={pageRef}
      className="flex min-h-screen items-center justify-center bg-[#f4f2ed] px-6 py-12 text-[#191919]"
    >
      <div className="mx-auto grid w-full max-w-5xl items-center gap-8 md:grid-cols-2 md:gap-12">
        {/* Text */}
        <div className="nf-text order-2 text-center md:order-1 md:text-left">
          <h1 className="font-aldrich text-4xl sm:text-5xl">Page not found</h1>

          <p className="mt-4 text-[15px] leading-relaxed text-black/60">
            Nothing lives at{" "}
            <code className="break-all rounded-md bg-black/[0.06] px-1.5 py-0.5 text-[13px] text-black/80">
              {pathname}
            </code>
            . It may have moved, or the link may be mistyped.
          </p>

          <div className="mt-7 flex flex-wrap justify-center gap-3 md:justify-start">
            <Link
              to="/"
              className="rounded-xl bg-[#191919] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-black/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#42cbf0]"
            >
              Go to home
            </Link>

            {canGoBack && (
              <button
                type="button"
                onClick={() => navigate(-1)}
                className="rounded-xl border border-black/15 px-5 py-3 text-sm font-medium transition-colors hover:bg-black/[0.04] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#42cbf0]"
              >
                Go back
              </button>
            )}
          </div>

          {HELPFUL_LINKS.length > 0 && (
            <ul className="mt-9 space-y-4 border-t border-black/10 pt-6">
              {HELPFUL_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm font-medium text-[#2563eb] underline-offset-4 hover:underline"
                  >
                    {link.label}
                  </Link>
                  <p className="mt-0.5 text-xs text-black/45">{link.hint}</p>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Illustration */}
        <div className="order-1 mx-auto w-full max-w-sm md:order-2 md:max-w-none">
          <Mascot />
        </div>
      </div>
    </main>
  );
}

function Mascot() {
  return (
    <svg
      viewBox="0 0 500 340"
      aria-hidden="true"
      className="block h-auto w-full font-aldrich"
    >
      <ellipse cx="240" cy="316" rx="140" ry="9" fill="#000" fillOpacity="0.07" />

      {/* Small thought cloud */}
      <g className="nf-cloud-small">
        <g fill="#f0eee8">
          <circle cx="70" cy="76" r="26" />
          <circle cx="98" cy="88" r="20" />
          <circle cx="48" cy="94" r="18" />
          <circle cx="76" cy="108" r="18" />
        </g>
        <text x="64" y="102" fontSize="42" fontWeight="700" fill="#dcd8ce" textAnchor="middle">?</text>
        <text x="100" y="84" fontSize="24" fontWeight="700" fill="#dcd8ce" textAnchor="middle" transform="rotate(14 100 84)">?</text>
      </g>

      {/* Big thought cloud */}
      <g className="nf-cloud-big">
        <g fill="#ece9e2">
          <circle cx="390" cy="72" r="44" />
          <circle cx="438" cy="98" r="36" />
          <circle cx="352" cy="100" r="34" />
          <circle cx="402" cy="124" r="34" />
          <circle cx="366" cy="52" r="28" />
        </g>
        <text x="375" y="116" fontSize="84" fontWeight="700" fill="#d6d2c8" textAnchor="middle" transform="rotate(-8 375 100)">?</text>
        <text x="436" y="108" fontSize="56" fontWeight="700" fill="#d6d2c8" textAnchor="middle" transform="rotate(14 436 90)">?</text>
        <text x="410" y="148" fontSize="44" fontWeight="700" fill="#d6d2c8" textAnchor="middle" transform="rotate(10 410 134)">?</text>
      </g>

      {/* Magnet */}
      <g transform="translate(240 56)">
        <g className="nf-magnet">
          <path d="M-60 250 V90 A60 60 0 0 1 60 90 V250" fill="none" stroke="#191919" strokeWidth="80" strokeLinejoin="round" />
          <path d="M-60 250 V90 A60 60 0 0 1 0 30" fill="none" stroke="#fd3059" strokeWidth="72" />
          <path d="M0 30 A60 60 0 0 1 60 90 V250" fill="none" stroke="#42cbf0" strokeWidth="72" />
          <path d="M-82 112 V212" stroke="#fff" strokeOpacity="0.4" strokeWidth="6" strokeLinecap="round" />
          <path d="M82 112 V212" stroke="#fff" strokeOpacity="0.4" strokeWidth="6" strokeLinecap="round" />

          {/* Pole caps */}
          <rect x="-96" y="222" width="72" height="30" fill="#fff" stroke="#191919" strokeWidth="4" />
          <rect x="24" y="222" width="72" height="30" fill="#fff" stroke="#191919" strokeWidth="4" />
          <rect x="-72" y="234" width="24" height="6" fill="#00b432" />
          <rect x="48" y="234" width="24" height="6" fill="#f6516f" />
          <rect x="57" y="225" width="6" height="24" fill="#f6516f" />

          {/* Face */}
          <circle className="nf-eye" cx="-17" cy="20" r="11" fill="#fff" stroke="#191919" strokeWidth="3" />
          <circle className="nf-eye" cx="17" cy="20" r="11" fill="#fff" stroke="#191919" strokeWidth="3" />
          <circle className="nf-pupil" cx="-17" cy="20" r="5" fill="#191919" />
          <circle className="nf-pupil" cx="17" cy="20" r="5" fill="#191919" />
          <path d="M-30 8 L-10 2 M10 2 L30 8" stroke="#191919" strokeWidth="4" strokeLinecap="round" fill="none" />
          <path d="M-11 46 Q-5.5 40 0 46 T11 46" stroke="#191919" strokeWidth="3.5" strokeLinecap="round" fill="none" />

          {/* Arm scratching its head */}
          <g className="nf-arm">
            <path d="M96 150 C150 150 150 60 70 8" fill="none" stroke="#191919" strokeWidth="6" strokeLinecap="round" />
            <circle cx="70" cy="8" r="11" fill="#191919" />
          </g>

          {/* Arm holding a paper */}
          <g transform="rotate(-14 -170 230)">
            <rect x="-196" y="196" width="52" height="66" rx="5" fill="#fff" stroke="#191919" strokeWidth="3" />
            <text x="-170" y="240" fontSize="34" fontWeight="700" fill="#2563eb" textAnchor="middle">?</text>
            <path d="M-186 250 H-154" stroke="#cfd3e6" strokeWidth="3" strokeLinecap="round" />
          </g>
          <path d="M-96 170 C-140 172 -150 200 -142 216" fill="none" stroke="#191919" strokeWidth="6" strokeLinecap="round" />
          <circle cx="-142" cy="218" r="10" fill="#191919" />

          {/* Floating question marks */}
          <text className="nf-qmark" x="-150" y="150" fontSize="34" fontWeight="700" fill="#42cbf0" textAnchor="middle">?</text>
          <text className="nf-qmark" x="-116" y="122" fontSize="24" fontWeight="700" fill="#fd3059" textAnchor="middle">?</text>
        </g>
      </g>
    </svg>
  );
}