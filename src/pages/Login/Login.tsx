
// // // // import { useRef, useState, type FormEvent } from "react";
// // // // import {
// // // //   Link,
// // // //   useLocation,
// // // //   useNavigate,
// // // //   type To,
// // // // } from "react-router-dom";
// // // // import gsap from "gsap";
// // // // import { useGSAP } from "@gsap/react";

// // // // import { useAppDispatch, useAppSelector } from "../../store/hooks";
// // // // import {
// // // //   loginUser,
// // // //   loginWithGoogle,
// // // // } from "../../features/auth/authThunks";

// // // // gsap.registerPlugin(useGSAP);

// // // // export default function Login() {
// // // //   const dispatch = useAppDispatch();
// // // //   const navigate = useNavigate();
// // // //   const location = useLocation();
// // // //   const pageRef = useRef<HTMLElement>(null);

// // // //   const { loading, error } = useAppSelector(
// // // //     (state) => state.auth
// // // //   );

// // // //   const [email, setEmail] = useState("");
// // // //   const [password, setPassword] = useState("");
// // // //   const [googleLoading, setGoogleLoading] = useState(false);

// // // //   const destination = getLoginDestination(location.state);

// // // //   useGSAP(
// // // //     () => {
// // // //       gsap.from(".login-card", {
// // // //         y: 25,
// // // //         opacity: 0,
// // // //         filter: "blur(6px)",
// // // //         duration: 0.7,
// // // //         ease: "power3.out",
// // // //       });
// // // //     },
// // // //     { scope: pageRef }
// // // //   );

// // // //   async function handleSubmit(event: FormEvent<HTMLFormElement>) {
// // // //     event.preventDefault();

// // // //     try {
// // // //       await dispatch(loginUser({ email, password })).unwrap();
// // // //       navigate(destination, { replace: true });
// // // //     } catch {
// // // //       // Redux stores the error.
// // // //     }
// // // //   }

// // // //   async function handleGoogleLogin() {
// // // //     if (loading || googleLoading) return;

// // // //     setGoogleLoading(true);

// // // //     try {
// // // //       await dispatch(loginWithGoogle()).unwrap();
// // // //       navigate(destination, { replace: true });
// // // //     } catch {
// // // //       // Redux stores the error, if configured to do so.
// // // //     } finally {
// // // //       setGoogleLoading(false);
// // // //     }
// // // //   }

// // // //   return (
// // // //     <main
// // // //       ref={pageRef}
// // // //       className="flex min-h-screen items-center justify-center bg-[#f4f2ed] px-4 py-10 text-[#191919]"
// // // //     >
// // // //       <section className="login-card w-full max-w-md rounded-2xl border border-black/10 bg-white p-6 shadow-xl shadow-black/5 sm:p-9">
// // // //         <Link
// // // //           to="/"
// // // //           className="mb-8 inline-block font-aldrich text-xl tracking-wide"
// // // //         >
// // // //           P.
// // // //         </Link>

// // // //         <p className="mb-2 text-xs uppercase tracking-[0.25em] text-black/45">
// // // //           Your account
// // // //         </p>

// // // //         <h1 className="font-aldrich text-3xl">
// // // //           Welcome back
// // // //         </h1>

// // // //         <p className="mt-2 text-sm text-black/55">
// // // //           Log in to continue to Meet Pritam.
// // // //         </p>

// // // //         <button
// // // //           type="button"
// // // //           onClick={handleGoogleLogin}
// // // //           disabled={loading || googleLoading}
// // // //           className="mt-7 flex w-full items-center justify-center gap-3 rounded-xl border border-black/15 px-4 py-3 text-sm font-medium transition hover:bg-black/[0.03] disabled:opacity-50"
// // // //         >
// // // //           <GoogleIcon />
// // // //           {googleLoading ? "Connecting..." : "Continue with Google"}
// // // //         </button>

// // // //         <div className="my-6 flex items-center gap-3">
// // // //           <div className="h-px flex-1 bg-black/10" />
// // // //           <span className="text-xs text-black/40">OR</span>
// // // //           <div className="h-px flex-1 bg-black/10" />
// // // //         </div>

// // // //         <form onSubmit={handleSubmit} className="space-y-4">
// // // //           <div>
// // // //             <label
// // // //               htmlFor="email"
// // // //               className="mb-2 block text-sm font-medium"
// // // //             >
// // // //               Email address
// // // //             </label>

// // // //             <input
// // // //               id="email"
// // // //               type="email"
// // // //               value={email}
// // // //               onChange={(event) => setEmail(event.target.value)}
// // // //               autoComplete="email"
// // // //               placeholder="you@example.com"
// // // //               required
// // // //               className="w-full rounded-xl border border-black/15 px-4 py-3 text-sm outline-none transition focus:border-black focus:ring-2 focus:ring-black/5"
// // // //             />
// // // //           </div>

// // // //           <div>
// // // //             <div className="mb-2 flex items-center justify-between gap-3">
// // // //               <label htmlFor="password" className="text-sm font-medium">
// // // //                 Password
// // // //               </label>

// // // //               <Link
// // // //                 to="/forgot-password"
// // // //                 className="text-xs text-black/50 hover:text-black"
// // // //               >
// // // //                 Forgot password?
// // // //               </Link>
// // // //             </div>

// // // //             <input
// // // //               id="password"
// // // //               type="password"
// // // //               value={password}
// // // //               onChange={(event) => setPassword(event.target.value)}
// // // //               autoComplete="current-password"
// // // //               placeholder="Enter your password"
// // // //               required
// // // //               className="w-full rounded-xl border border-black/15 px-4 py-3 text-sm outline-none transition focus:border-black focus:ring-2 focus:ring-black/5"
// // // //             />
// // // //           </div>

// // // //           {error && (
// // // //             <p
// // // //               role="alert"
// // // //               className="rounded-lg bg-red-50 p-3 text-sm text-red-700"
// // // //             >
// // // //               {error}
// // // //             </p>
// // // //           )}

// // // //           <button
// // // //             type="submit"
// // // //             disabled={loading || googleLoading}
// // // //             className="flex w-full items-center justify-center rounded-xl bg-[#191919] px-4 py-3 text-sm font-medium text-white transition hover:bg-black/80 disabled:cursor-not-allowed disabled:opacity-50"
// // // //           >
// // // //             {loading ? "Logging in..." : "Log in"}
// // // //           </button>
// // // //         </form>

// // // //         <p className="mt-7 text-center text-sm text-black/55">
// // // //           Don't have an account?{" "}
// // // //           <Link
// // // //             to="/register"
// // // //             className="font-semibold text-black underline underline-offset-4"
// // // //           >
// // // //             Register
// // // //           </Link>
// // // //         </p>
// // // //       </section>
// // // //     </main>
// // // //   );
// // // // }

// // // // function getLoginDestination(state: unknown): To {
// // // //   if (
// // // //     typeof state === "object" &&
// // // //     state !== null &&
// // // //     "from" in state &&
// // // //     typeof state.from === "object" &&
// // // //     state.from !== null &&
// // // //     "pathname" in state.from &&
// // // //     typeof state.from.pathname === "string"
// // // //   ) {
// // // //     const from = state.from as {
// // // //       pathname: string;
// // // //       search?: string;
// // // //       hash?: string;
// // // //     };

// // // //     return {
// // // //       pathname: from.pathname,
// // // //       search: from.search ?? "",
// // // //       hash: from.hash ?? "",
// // // //     };
// // // //   }

// // // //   return "/dashboard";
// // // // }

// // // // function GoogleIcon() {
// // // //   return (
// // // //     <svg
// // // //       width="20"
// // // //       height="20"
// // // //       viewBox="0 0 48 48"
// // // //       aria-hidden="true"
// // // //     >
// // // //       <path
// // // //         fill="#EA4335"
// // // //         d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5Z"
// // // //       />
// // // //       <path
// // // //         fill="#4285F4"
// // // //         d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.75 7.18l7.72 5.99c4.51-4.18 7.07-10.33 7.07-17.64Z"
// // // //       />
// // // //       <path
// // // //         fill="#FBBC05"
// // // //         d="M10.53 28.59A14.4 14.4 0 0 1 9.75 24c0-1.59.27-3.13.76-4.59l-7.98-6.19A23.93 23.93 0 0 0 0 24c0 3.87.93 7.52 2.56 10.78l7.97-6.19Z"
// // // //       />
// // // //       <path
// // // //         fill="#34A853"
// // // //         d="M24 48c6.48 0 11.93-2.13 15.91-5.81l-7.72-5.99c-2.14 1.45-4.89 2.3-8.19 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48Z"
// // // //       />
// // // //     </svg>
// // // //   );
// // // // }













// // // import { useEffect, useRef, useState } from "react";
// // // import { Link, useLocation, useNavigate, type To } from "react-router-dom";
// // // import gsap from "gsap";
// // // import { useGSAP } from "@gsap/react";

// // // import { useAppDispatch, useAppSelector } from "../../store/hooks";
// // // import { loginWithGoogle } from "../../features/auth/authThunks";
// // // // Put the magnet image at src/assets/magnet.png (adjust the path if needed).
// // // import magnetImg from "./magnet.png";

// // // gsap.registerPlugin(useGSAP);

// // // /* ---- Tuning knobs -------------------------------------------------- */
// // // const MAGNET_SIZE = 120; // px
// // // const MAGNET_GAP = 14; // px between card edge and magnet poles
// // // const PULL_RADIUS = 260; // px: how far from the button the pull starts
// // // const PULL_STRENGTH = 0.8; // 0..1: how much the cursor is dragged to the button
// // // const CLICK_SNAP = 70; // px: a click this close to the button counts as a click on it
// // // const RIPPLE_EVERY = 650; // ms between waves
// // // const RED = "#fd3059";
// // // const BLUE = "#42cbf0";
// // // /* -------------------------------------------------------------------- */

// // // export default function Login() {
// // //   const dispatch = useAppDispatch();
// // //   const navigate = useNavigate();
// // //   const location = useLocation();

// // //   const pageRef = useRef<HTMLElement>(null);
// // //   const cardRef = useRef<HTMLElement>(null);
// // //   const buttonRef = useRef<HTMLButtonElement>(null);
// // //   const magnetRef = useRef<HTMLImageElement>(null);
// // //   const cursorRef = useRef<HTMLDivElement>(null);
// // //   const waveLayerRef = useRef<HTMLDivElement>(null);

// // //   const { loading, error } = useAppSelector((state) => state.auth);
// // //   const [googleLoading, setGoogleLoading] = useState(false);

// // //   const destination = getLoginDestination(location.state);
// // //   const busy = loading || googleLoading;

// // //   async function handleGoogleLogin() {
// // //     if (busy) return;
// // //     setGoogleLoading(true);

// // //     try {
// // //       await dispatch(loginWithGoogle()).unwrap();
// // //       navigate(destination, { replace: true });
// // //     } catch {
// // //       // Redux stores the error.
// // //     } finally {
// // //       setGoogleLoading(false);
// // //     }
// // //   }

// // //   // Lets the window-level click handler always call the latest version.
// // //   const loginRef = useRef(handleGoogleLogin);
// // //   loginRef.current = handleGoogleLogin;

// // //   /* Card entrance */
// // //   useGSAP(
// // //     () => {
// // //       gsap.from(".login-card", {
// // //         y: 25,
// // //         opacity: 0,
// // //         filter: "blur(6px)",
// // //         duration: 0.7,
// // //         ease: "power3.out",
// // //       });
// // //     },
// // //     { scope: pageRef }
// // //   );

// // //   /* Magnet + magnetic cursor + waves */
// // //   useEffect(() => {
// // //     const page = pageRef.current;
// // //     const card = cardRef.current;
// // //     const button = buttonRef.current;
// // //     const magnet = magnetRef.current;
// // //     const cursor = cursorRef.current;
// // //     const waveLayer = waveLayerRef.current;
// // //     if (!page || !card || !button || !magnet || !cursor || !waveLayer) return;

// // //     // Only on devices with a real mouse, and only if motion is welcome.
// // //     const fine = window.matchMedia("(pointer: fine)").matches;
// // //     const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
// // //     if (!fine || reduced) return;

// // //     page.classList.add("fx-on"); // hides the native cursor (see <style> below)

// // //     const s = {
// // //       seen: false,
// // //       px: 0, // real pointer
// // //       py: 0,
// // //       cx: 0, // displayed (pulled) cursor
// // //       cy: 0,
// // //       mx: 0, // magnet
// // //       my: 0,
// // //       ang: 0,
// // //       magnetReady: false,
// // //       magnetVisible: false,
// // //       lastWave: 0,
// // //     };

// // //     gsap.set(cursor, { xPercent: -50, yPercent: -50, opacity: 0 });
// // //     gsap.set(magnet, { xPercent: -50, yPercent: -50, opacity: 0, scale: 0.5 });

// // //     const smooth = (t: number) => t * t * (3 - 2 * t);

// // //     function emitWave(x: number, y: number, color: string, delay = 0) {
// // //       const ring = document.createElement("span");
// // //       Object.assign(ring.style, {
// // //         position: "absolute",
// // //         left: `${x}px`,
// // //         top: `${y}px`,
// // //         width: "14px",
// // //         height: "14px",
// // //         marginLeft: "-7px",
// // //         marginTop: "-7px",
// // //         borderRadius: "9999px",
// // //         border: `2px solid ${color}`,
// // //       });
// // //       waveLayer!.appendChild(ring);
// // //       gsap.fromTo(
// // //         ring,
// // //         { scale: 0.5, opacity: 0.75 },
// // //         {
// // //           scale: 4.2,
// // //           opacity: 0,
// // //           duration: 1.25,
// // //           delay,
// // //           ease: "power2.out",
// // //           onComplete: () => ring.remove(),
// // //         }
// // //       );
// // //     }

// // //     function setMagnetVisible(visible: boolean) {
// // //       if (s.magnetVisible === visible) return;
// // //       s.magnetVisible = visible;
// // //       gsap.to(magnet, {
// // //         opacity: visible ? 1 : 0,
// // //         scale: visible ? 1 : 0.5,
// // //         duration: visible ? 0.35 : 0.22,
// // //         ease: visible ? "back.out(1.6)" : "power2.in",
// // //         overwrite: "auto",
// // //       });
// // //     }

// // //     function onMove(e: PointerEvent) {
// // //       s.px = e.clientX;
// // //       s.py = e.clientY;
// // //       if (!s.seen) {
// // //         s.seen = true;
// // //         s.cx = s.px;
// // //         s.cy = s.py;
// // //         gsap.to(cursor, { opacity: 1, duration: 0.2 });
// // //       }
// // //     }

// // //     function onLeaveWindow() {
// // //       s.seen = false;
// // //       setMagnetVisible(false);
// // //       gsap.to(cursor, { opacity: 0, duration: 0.2 });
// // //     }

// // //     // A click near the button counts as a click on it, because the
// // //     // visible cursor was pulled onto the button.
// // //     function onClick(e: MouseEvent) {
// // //       const target = e.target as Element | null;
// // //       if (target?.closest("a, button")) return;
// // //       const b = button!.getBoundingClientRect();
// // //       const dx = Math.max(b.left - e.clientX, 0, e.clientX - b.right);
// // //       const dy = Math.max(b.top - e.clientY, 0, e.clientY - b.bottom);
// // //       if (Math.hypot(dx, dy) <= CLICK_SNAP) loginRef.current();
// // //     }

// // //     let raf = 0;
// // //     let last = performance.now();

// // //     function tick(now: number) {
// // //       raf = requestAnimationFrame(tick);
// // //       const dt = Math.min((now - last) / 1000, 0.05);
// // //       last = now;
// // //       if (!s.seen) return;

// // //       const c = card!.getBoundingClientRect();
// // //       const b = button!.getBoundingClientRect();
// // //       const bx = b.left + b.width / 2;
// // //       const by = b.top + b.height / 2;

// // //       /* 1. Magnetic pull on the cursor */
// // //       const ddx = Math.max(b.left - s.px, 0, s.px - b.right);
// // //       const ddy = Math.max(b.top - s.py, 0, s.py - b.bottom);
// // //       const dist = Math.hypot(ddx, ddy);
// // //       const pull = dist < PULL_RADIUS ? smooth(1 - dist / PULL_RADIUS) : 0;

// // //       const tx = s.px + (bx - s.px) * pull * PULL_STRENGTH;
// // //       const ty = s.py + (by - s.py) * pull * PULL_STRENGTH;
// // //       const kc = 1 - Math.exp(-dt * 28);
// // //       s.cx += (tx - s.cx) * kc;
// // //       s.cy += (ty - s.cy) * kc;

// // //       gsap.set(cursor, {
// // //         x: s.cx,
// // //         y: s.cy,
// // //         scale: 1 + pull * 0.7,
// // //       });

// // //       /* 2. Magnet: face the cursor, sit between card and cursor */
// // //       const inside =
// // //         s.px >= c.left && s.px <= c.right && s.py >= c.top && s.py <= c.bottom;
// // //       setMagnetVisible(!inside);

// // //       if (!inside) {
// // //         const ccx = c.left + c.width / 2;
// // //         const ccy = c.top + c.height / 2;
// // //         const vx = s.cx - ccx;
// // //         const vy = s.cy - ccy;
// // //         const len = Math.hypot(vx, vy) || 1;

// // //         // Where the line from card centre to cursor crosses the card edge.
// // //         const t = Math.min(
// // //           c.width / 2 / (Math.abs(vx) || 1e-6),
// // //           c.height / 2 / (Math.abs(vy) || 1e-6)
// // //         );
// // //         const edgeDist = len * (1 - Math.min(t, 1));
// // //         const offset = Math.max(
// // //           0,
// // //           Math.min(MAGNET_SIZE / 2 + MAGNET_GAP, edgeDist - MAGNET_SIZE / 2 - 10)
// // //         );

// // //         let tmx = ccx + vx * t + (vx / len) * offset;
// // //         let tmy = ccy + vy * t + (vy / len) * offset;
// // //         const half = MAGNET_SIZE / 2;
// // //         tmx = Math.min(Math.max(tmx, half), window.innerWidth - half);
// // //         tmy = Math.min(Math.max(tmy, half), window.innerHeight - half);

// // //         if (!s.magnetReady) {
// // //           s.mx = tmx;
// // //           s.my = tmy;
// // //           s.magnetReady = true;
// // //         } else {
// // //           const km = 1 - Math.exp(-dt * 9);
// // //           s.mx += (tmx - s.mx) * km;
// // //           s.my += (tmy - s.my) * km;
// // //         }

// // //         // The artwork's poles point down, so subtract 90°.
// // //         const target = (Math.atan2(s.cy - s.my, s.cx - s.mx) * 180) / Math.PI - 90;
// // //         const delta = ((target - s.ang + 540) % 360) - 180; // shortest way round
// // //         s.ang += delta * (1 - Math.exp(-dt * 12));

// // //         gsap.set(magnet, { x: s.mx, y: s.my, rotation: s.ang });
// // //       }

// // //       /* 3. Waves from the cursor */
// // //       if (now - s.lastWave > RIPPLE_EVERY) {
// // //         s.lastWave = now;
// // //         emitWave(s.cx, s.cy, RED);
// // //         emitWave(s.cx, s.cy, BLUE, 0.18);
// // //       }
// // //     }

// // //     window.addEventListener("pointermove", onMove);
// // //     window.addEventListener("click", onClick);
// // //     document.documentElement.addEventListener("mouseleave", onLeaveWindow);
// // //     raf = requestAnimationFrame(tick);

// // //     return () => {
// // //       cancelAnimationFrame(raf);
// // //       window.removeEventListener("pointermove", onMove);
// // //       window.removeEventListener("click", onClick);
// // //       document.documentElement.removeEventListener("mouseleave", onLeaveWindow);
// // //       page.classList.remove("fx-on");
// // //       gsap.killTweensOf([cursor, magnet]);
// // //       waveLayer.replaceChildren();
// // //     };
// // //   }, []);

// // //   return (
// // //     <main
// // //       ref={pageRef}
// // //       className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#f4f2ed] px-4 py-10 text-[#191919]"
// // //     >
// // //       <style>{`.fx-on, .fx-on * { cursor: none !important; }`}</style>

// // //       {/* Magnet sits behind the card, so it slides out from under its edge */}
// // //       <img
// // //         ref={magnetRef}
// // //         src={magnetImg}
// // //         alt=""
// // //         aria-hidden="true"
// // //         draggable={false}
// // //         width={MAGNET_SIZE}
// // //         height={MAGNET_SIZE}
// // //         className="pointer-events-none fixed left-0 top-0 z-0 select-none opacity-0 drop-shadow-[0_10px_14px_rgba(0,0,0,0.18)]"
// // //       />

// // //       <section
// // //         ref={cardRef}
// // //         className="login-card relative z-10 w-full max-w-sm rounded-2xl border border-black/10 bg-white p-8 shadow-xl shadow-black/5 sm:p-10"
// // //       >
// // //         <Link to="/" className="mb-8 inline-block font-aldrich text-xl tracking-wide">
// // //           P.
// // //         </Link>

// // //         <h1 className="font-aldrich text-3xl">Welcome back</h1>

// // //         <p className="mt-2 text-sm text-black/55">
// // //           Sign in with your Google account to continue to Meet Pritam.
// // //         </p>

// // //         <button
// // //           ref={buttonRef}
// // //           type="button"
// // //           onClick={handleGoogleLogin}
// // //           disabled={busy}
// // //           className="mt-8 flex w-full items-center justify-center gap-3 rounded-xl bg-[#191919] px-4 py-4 text-sm font-medium text-white transition hover:bg-black/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#42cbf0] disabled:cursor-not-allowed disabled:opacity-50"
// // //         >
// // //           <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white">
// // //             <GoogleIcon />
// // //           </span>
// // //           {googleLoading ? "Connecting..." : "Continue with Google"}
// // //         </button>

// // //         {error && (
// // //           <p role="alert" className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">
// // //             {error}
// // //           </p>
// // //         )}
// // //       </section>

// // //       {/* Custom cursor + waves (above everything, never blocks clicks) */}
// // //       <div
// // //         ref={waveLayerRef}
// // //         aria-hidden="true"
// // //         className="pointer-events-none fixed inset-0 z-[60]"
// // //       />
// // //       <div
// // //         ref={cursorRef}
// // //         aria-hidden="true"
// // //         className="pointer-events-none fixed left-0 top-0 z-[61] h-3.5 w-3.5 rounded-full border-2 border-[#191919] opacity-0"
// // //         style={{
// // //           background: `conic-gradient(from 90deg, ${RED} 0 50%, ${BLUE} 50% 100%)`,
// // //         }}
// // //       />
// // //     </main>
// // //   );
// // // }

// // // function getLoginDestination(state: unknown): To {
// // //   if (
// // //     typeof state === "object" &&
// // //     state !== null &&
// // //     "from" in state &&
// // //     typeof state.from === "object" &&
// // //     state.from !== null &&
// // //     "pathname" in state.from &&
// // //     typeof state.from.pathname === "string"
// // //   ) {
// // //     const from = state.from as { pathname: string; search?: string; hash?: string };

// // //     return {
// // //       pathname: from.pathname,
// // //       search: from.search ?? "",
// // //       hash: from.hash ?? "",
// // //     };
// // //   }

// // //   return "/dashboard";
// // // }

// // // function GoogleIcon() {
// // //   return (
// // //     <svg width="16" height="16" viewBox="0 0 48 48" aria-hidden="true">
// // //       <path
// // //         fill="#EA4335"
// // //         d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5Z"
// // //       />
// // //       <path
// // //         fill="#4285F4"
// // //         d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.75 7.18l7.72 5.99c4.51-4.18 7.07-10.33 7.07-17.64Z"
// // //       />
// // //       <path
// // //         fill="#FBBC05"
// // //         d="M10.53 28.59A14.4 14.4 0 0 1 9.75 24c0-1.59.27-3.13.76-4.59l-7.98-6.19A23.93 23.93 0 0 0 0 24c0 3.87.93 7.52 2.56 10.78l7.97-6.19Z"
// // //       />
// // //       <path
// // //         fill="#34A853"
// // //         d="M24 48c6.48 0 11.93-2.13 15.91-5.81l-7.72-5.99c-2.14 1.45-4.89 2.3-8.19 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48Z"
// // //       />
// // //     </svg>
// // //   );
// // // }















// // import { useEffect, useRef, useState } from "react";
// // import { Link, useLocation, useNavigate, type To } from "react-router-dom";
// // import gsap from "gsap";
// // import { useGSAP } from "@gsap/react";

// // import { useAppDispatch, useAppSelector } from "../../store/hooks";
// // import { loginWithGoogle } from "../../features/auth/authThunks";
// // // Put the magnet image at src/assets/magnet.png (adjust the path if needed).
// // import magnetImg from "./magnet2.png";

// // gsap.registerPlugin(useGSAP);

// // /* ---- Tuning knobs -------------------------------------------------- */
// // const MAGNET_H = 170; // px, display height of the magnet picture
// // const MAGNET_GAP = 14; // px between card edge and magnet
// // // Direction the poles point in the picture, in degrees
// // // (0 = right, 90 = down, -90 = up). In this artwork they point up, tilted right.
// // const MAGNET_FACING = -72;
// // const PULL_RADIUS = 280; // px: how far from the button its pull on you starts
// // const BUTTON_MAX_SHIFT = 14; // px: how far the button leans toward the mouse
// // const WAVE_EVERY = 900; // ms between wave groups
// // /* -------------------------------------------------------------------- */

// // export default function Login() {
// //   const dispatch = useAppDispatch();
// //   const navigate = useNavigate();
// //   const location = useLocation();

// //   const pageRef = useRef<HTMLElement>(null);
// //   const cardRef = useRef<HTMLElement>(null);
// //   const buttonRef = useRef<HTMLButtonElement>(null);
// //   const magnetRef = useRef<HTMLImageElement>(null);
// //   const waveLayerRef = useRef<HTMLDivElement>(null);

// //   const { loading, error } = useAppSelector((state) => state.auth);
// //   const [googleLoading, setGoogleLoading] = useState(false);

// //   const destination = getLoginDestination(location.state);
// //   const busy = loading || googleLoading;

// //   async function handleGoogleLogin() {
// //     if (busy) return;
// //     setGoogleLoading(true);

// //     try {
// //       await dispatch(loginWithGoogle()).unwrap();
// //       navigate(destination, { replace: true });
// //     } catch {
// //       // Redux stores the error.
// //     } finally {
// //       setGoogleLoading(false);
// //     }
// //   }

// //   /* Card entrance */
// //   useGSAP(
// //     () => {
// //       gsap.from(".login-card", {
// //         y: 25,
// //         opacity: 0,
// //         filter: "blur(6px)",
// //         duration: 0.7,
// //         ease: "power3.out",
// //       });
// //     },
// //     { scope: pageRef }
// //   );

// //   /* Magnet, leaning button and waves. The real cursor is left alone. */
// //   useEffect(() => {
// //     const card = cardRef.current;
// //     const button = buttonRef.current;
// //     const magnet = magnetRef.current;
// //     const waveLayer = waveLayerRef.current;
// //     if (!card || !button || !magnet || !waveLayer) return;

// //     // Only on devices with a real mouse, and only if motion is welcome.
// //     const fine = window.matchMedia("(pointer: fine)").matches;
// //     const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
// //     if (!fine || reduced) return;

// //     const s = {
// //       seen: false,
// //       px: 0, // real pointer
// //       py: 0,
// //       mx: 0, // magnet
// //       my: 0,
// //       ang: 0,
// //       bx: 0, // button lean
// //       by: 0,
// //       magnetReady: false,
// //       magnetVisible: false,
// //       lastWave: 0,
// //     };

// //     gsap.set(magnet, { xPercent: -50, yPercent: -50, opacity: 0, scale: 0.5 });

// //     const smooth = (t: number) => t * t * (3 - 2 * t);

// //     // One soft, see-through ring, like a ripple on water.
// //     function ring(x: number, y: number, delay: number, strength: number) {
// //       const el = document.createElement("span");
// //       Object.assign(el.style, {
// //         position: "absolute",
// //         left: `${x}px`,
// //         top: `${y}px`,
// //         width: "20px",
// //         height: "20px",
// //         marginLeft: "-10px",
// //         marginTop: "-10px",
// //         borderRadius: "9999px",
// //         border: "1.5px solid rgba(66, 203, 240, 0.55)",
// //         background:
// //           "radial-gradient(circle, rgba(66,203,240,0) 58%, rgba(66,203,240,0.16) 100%)",
// //         boxShadow:
// //           "0 0 14px rgba(66,203,240,0.22), inset 0 0 10px rgba(255,255,255,0.45)",
// //       });
// //       waveLayer!.appendChild(el);
// //       gsap.fromTo(
// //         el,
// //         { scale: 0.2, opacity: strength },
// //         {
// //           scale: 6.5,
// //           opacity: 0,
// //           duration: 2.1,
// //           delay,
// //           ease: "power1.out",
// //           onComplete: () => el.remove(),
// //         }
// //       );
// //     }

// //     function emitWave(x: number, y: number) {
// //       ring(x, y, 0, 0.9);
// //       ring(x, y, 0.3, 0.6);
// //       ring(x, y, 0.6, 0.35);
// //     }

// //     function setMagnetVisible(visible: boolean) {
// //       if (s.magnetVisible === visible) return;
// //       s.magnetVisible = visible;
// //       gsap.to(magnet, {
// //         opacity: visible ? 1 : 0,
// //         scale: visible ? 1 : 0.5,
// //         duration: visible ? 0.35 : 0.22,
// //         ease: visible ? "back.out(1.6)" : "power2.in",
// //         overwrite: "auto",
// //       });
// //     }

// //     function onMove(e: PointerEvent) {
// //       s.px = e.clientX;
// //       s.py = e.clientY;
// //       s.seen = true;
// //     }

// //     function onLeaveWindow() {
// //       s.seen = false;
// //       setMagnetVisible(false);
// //     }

// //     let raf = 0;
// //     let last = performance.now();

// //     function tick(now: number) {
// //       raf = requestAnimationFrame(tick);
// //       const dt = Math.min((now - last) / 1000, 0.05);
// //       last = now;

// //       /* Button leans toward the mouse when it is near */
// //       const b = button!.getBoundingClientRect();
// //       const bcx = b.left + b.width / 2 - s.bx; // centre without the current lean
// //       const bcy = b.top + b.height / 2 - s.by;

// //       let tbx = 0;
// //       let tby = 0;
// //       if (s.seen) {
// //         const vx = s.px - bcx;
// //         const vy = s.py - bcy;
// //         const d = Math.hypot(vx, vy) || 1;
// //         const pull = d < PULL_RADIUS ? smooth(1 - d / PULL_RADIUS) : 0;
// //         tbx = (vx / d) * pull * BUTTON_MAX_SHIFT;
// //         tby = (vy / d) * pull * BUTTON_MAX_SHIFT;
// //       }
// //       const kb = 1 - Math.exp(-dt * 10);
// //       s.bx += (tbx - s.bx) * kb;
// //       s.by += (tby - s.by) * kb;
// //       gsap.set(button, { x: s.bx, y: s.by });

// //       if (!s.seen) return;

// //       /* Magnet: face the mouse, sit between card and mouse */
// //       const c = card!.getBoundingClientRect();
// //       const inside =
// //         s.px >= c.left && s.px <= c.right && s.py >= c.top && s.py <= c.bottom;
// //       setMagnetVisible(!inside);

// //       if (!inside) {
// //         const ccx = c.left + c.width / 2;
// //         const ccy = c.top + c.height / 2;
// //         const vx = s.px - ccx;
// //         const vy = s.py - ccy;
// //         const len = Math.hypot(vx, vy) || 1;

// //         // Where the line from card centre to mouse crosses the card edge.
// //         const t = Math.min(
// //           c.width / 2 / (Math.abs(vx) || 1e-6),
// //           c.height / 2 / (Math.abs(vy) || 1e-6)
// //         );
// //         const edgeDist = len * (1 - Math.min(t, 1));
// //         const offset = Math.max(
// //           0,
// //           Math.min(MAGNET_H / 2 + MAGNET_GAP, edgeDist - MAGNET_H / 2 - 10)
// //         );

// //         let tmx = ccx + vx * t + (vx / len) * offset;
// //         let tmy = ccy + vy * t + (vy / len) * offset;
// //         const half = MAGNET_H / 2;
// //         tmx = Math.min(Math.max(tmx, half), window.innerWidth - half);
// //         tmy = Math.min(Math.max(tmy, half), window.innerHeight - half);

// //         if (!s.magnetReady) {
// //           s.mx = tmx;
// //           s.my = tmy;
// //           s.magnetReady = true;
// //         } else {
// //           const km = 1 - Math.exp(-dt * 9);
// //           s.mx += (tmx - s.mx) * km;
// //           s.my += (tmy - s.my) * km;
// //         }

// //         const target =
// //           (Math.atan2(s.py - s.my, s.px - s.mx) * 180) / Math.PI - MAGNET_FACING;
// //         const delta = ((target - s.ang + 540) % 360) - 180; // shortest way round
// //         s.ang += delta * (1 - Math.exp(-dt * 12));

// //         gsap.set(magnet, { x: s.mx, y: s.my, rotation: s.ang });
// //       }

// //       /* Waves from the real mouse position */
// //       if (now - s.lastWave > WAVE_EVERY) {
// //         s.lastWave = now;
// //         emitWave(s.px, s.py);
// //       }
// //     }

// //     window.addEventListener("pointermove", onMove);
// //     document.documentElement.addEventListener("mouseleave", onLeaveWindow);
// //     raf = requestAnimationFrame(tick);

// //     return () => {
// //       cancelAnimationFrame(raf);
// //       window.removeEventListener("pointermove", onMove);
// //       document.documentElement.removeEventListener("mouseleave", onLeaveWindow);
// //       gsap.killTweensOf([magnet, button]);
// //       waveLayer.replaceChildren();
// //     };
// //   }, []);

// //   return (
// //     <main
// //       ref={pageRef}
// //       className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#f4f2ed] px-4 py-10 text-[#191919]"
// //     >
// //       {/* Magnet sits behind the card, so it slides out from under its edge */}
// //       <img
// //         ref={magnetRef}
// //         src={magnetImg}
// //         alt=""
// //         aria-hidden="true"
// //         draggable={false}
// //         style={{ height: MAGNET_H, width: "auto" }}
// //         className="pointer-events-none fixed left-0 top-0 z-0 select-none opacity-0 drop-shadow-[0_10px_14px_rgba(0,0,0,0.18)]"
// //       />

// //       <section
// //         ref={cardRef}
// //         className="login-card relative z-10 w-full max-w-sm rounded-2xl border border-black/10 bg-white p-8 shadow-xl shadow-black/5 sm:p-10"
// //       >
// //         <Link to="/" className="mb-8 inline-block font-aldrich text-xl tracking-wide">
// //           P.
// //         </Link>

// //         <h1 className="font-aldrich text-3xl">Welcome back</h1>

// //         <p className="mt-2 text-sm text-black/55">
// //           Sign in with your Google account to continue to Meet Pritam.
// //         </p>

// //         <button
// //           ref={buttonRef}
// //           type="button"
// //           onClick={handleGoogleLogin}
// //           disabled={busy}
// //           className="mt-8 flex w-full items-center justify-center gap-3 rounded-xl bg-[#191919] px-4 py-4 text-sm font-medium text-white transition-colors hover:bg-black/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#42cbf0] disabled:cursor-not-allowed disabled:opacity-50"
// //         >
// //           <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white">
// //             <GoogleIcon />
// //           </span>
// //           {googleLoading ? "Connecting..." : "Continue with Google"}
// //         </button>

// //         {error && (
// //           <p role="alert" className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">
// //             {error}
// //           </p>
// //         )}
// //       </section>

// //       {/* Waves (above everything, never blocks clicks) */}
// //       <div
// //         ref={waveLayerRef}
// //         aria-hidden="true"
// //         className="pointer-events-none fixed inset-0 z-[60]"
// //       />
// //     </main>
// //   );
// // }

// // function getLoginDestination(state: unknown): To {
// //   if (
// //     typeof state === "object" &&
// //     state !== null &&
// //     "from" in state &&
// //     typeof state.from === "object" &&
// //     state.from !== null &&
// //     "pathname" in state.from &&
// //     typeof state.from.pathname === "string"
// //   ) {
// //     const from = state.from as { pathname: string; search?: string; hash?: string };

// //     return {
// //       pathname: from.pathname,
// //       search: from.search ?? "",
// //       hash: from.hash ?? "",
// //     };
// //   }

// //   return "/dashboard";
// // }

// // function GoogleIcon() {
// //   return (
// //     <svg width="16" height="16" viewBox="0 0 48 48" aria-hidden="true">
// //       <path
// //         fill="#EA4335"
// //         d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5Z"
// //       />
// //       <path
// //         fill="#4285F4"
// //         d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.75 7.18l7.72 5.99c4.51-4.18 7.07-10.33 7.07-17.64Z"
// //       />
// //       <path
// //         fill="#FBBC05"
// //         d="M10.53 28.59A14.4 14.4 0 0 1 9.75 24c0-1.59.27-3.13.76-4.59l-7.98-6.19A23.93 23.93 0 0 0 0 24c0 3.87.93 7.52 2.56 10.78l7.97-6.19Z"
// //       />
// //       <path
// //         fill="#34A853"
// //         d="M24 48c6.48 0 11.93-2.13 15.91-5.81l-7.72-5.99c-2.14 1.45-4.89 2.3-8.19 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48Z"
// //       />
// //     </svg>
// //   );
// // }



















// // import { useEffect, useRef, useState } from "react";
// // import { Link, useLocation, useNavigate, type To } from "react-router-dom";
// // import gsap from "gsap";
// // import { useGSAP } from "@gsap/react";

// // import { useAppDispatch, useAppSelector } from "../../store/hooks";
// // import { loginWithGoogle } from "../../features/auth/authThunks";
// // // Put both pictures in src/assets (adjust the paths if needed).
// // import magnetImg from "./magnet2.png";
// // import characterImg from "./login-character.png";

// // gsap.registerPlugin(useGSAP);

// // /* ---- Tuning knobs -------------------------------------------------- */
// // const SMALL_SCREEN = "(max-width: 767px)"; // below this, show the character

// // const MAGNET_H = 170; // px, display height of the magnet picture
// // const MAGNET_GAP = 14; // px between card edge and magnet
// // // Direction the poles point in the picture, in degrees
// // // (0 = right, 90 = down, -90 = up). In this artwork they point up, tilted right.
// // const MAGNET_FACING = -72;
// // // Pole caps, measured from the picture's centre, in px at MAGNET_H = 170.
// // const POLE_LEFT = { x: -12, y: -76 };
// // const POLE_RIGHT = { x: 47, y: -52 };

// // const PULL_RADIUS = 280; // px: how far from the button its pull starts
// // const BUTTON_MAX_SHIFT = 14; // px: how far the button leans toward the mouse
// // const FIELD_RANGE = 520; // px: curvy lines fade out beyond this distance

// // const WAVE_EVERY = 1000; // ms between waves
// // const WAVE_SIZE = 12; // px, starting size of a wave
// // const WAVE_GROW = 3.4; // how many times bigger a wave gets
// // const WAVE_ALPHA = 0.4; // 0..1, how visible a wave starts out
// // /* -------------------------------------------------------------------- */

// // function useSmallScreen() {
// //   const [small, setSmall] = useState(
// //     () => typeof window !== "undefined" && window.matchMedia(SMALL_SCREEN).matches
// //   );

// //   useEffect(() => {
// //     const mq = window.matchMedia(SMALL_SCREEN);
// //     const update = () => setSmall(mq.matches);
// //     update();
// //     mq.addEventListener("change", update);
// //     return () => mq.removeEventListener("change", update);
// //   }, []);

// //   return small;
// // }

// // export default function Login() {
// //   const dispatch = useAppDispatch();
// //   const navigate = useNavigate();
// //   const location = useLocation();
// //   const small = useSmallScreen();

// //   const pageRef = useRef<HTMLElement>(null);
// //   const cardRef = useRef<HTMLElement>(null);
// //   const buttonRef = useRef<HTMLButtonElement>(null);
// //   const magnetRef = useRef<HTMLImageElement>(null);
// //   const waveLayerRef = useRef<HTMLDivElement>(null);
// //   const fieldRef = useRef<SVGSVGElement>(null);

// //   const { loading, error } = useAppSelector((state) => state.auth);
// //   const [googleLoading, setGoogleLoading] = useState(false);

// //   const destination = getLoginDestination(location.state);
// //   const busy = loading || googleLoading;

// //   async function handleGoogleLogin() {
// //     if (busy) return;
// //     setGoogleLoading(true);

// //     try {
// //       await dispatch(loginWithGoogle()).unwrap();
// //       navigate(destination, { replace: true });
// //     } catch {
// //       // Redux stores the error.
// //     } finally {
// //       setGoogleLoading(false);
// //     }
// //   }

// //   /* Entrance (card on desktop, character on small screens) */
// //   useGSAP(
// //     () => {
// //       gsap.from(".login-card", {
// //         y: 25,
// //         opacity: 0,
// //         filter: "blur(6px)",
// //         duration: 0.7,
// //         ease: "power3.out",
// //       });
// //     },
// //     { scope: pageRef, dependencies: [small] }
// //   );

// //   /* Magnet, curvy field lines, leaning button and waves (desktop only) */
// //   useEffect(() => {
// //     if (small) return;

// //     const card = cardRef.current;
// //     const button = buttonRef.current;
// //     const magnet = magnetRef.current;
// //     const waveLayer = waveLayerRef.current;
// //     const field = fieldRef.current;
// //     if (!card || !button || !magnet || !waveLayer || !field) return;

// //     // Only on devices with a real mouse, and only if motion is welcome.
// //     const fine = window.matchMedia("(pointer: fine)").matches;
// //     const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
// //     if (!fine || reduced) return;

// //     const SVG_NS = "http://www.w3.org/2000/svg";
// //     // Three curved lines from each pole, red from one pole and blue from the other.
// //     const lines = [
// //       { pole: POLE_LEFT, bend: -0.34, color: "253,48,89" },
// //       { pole: POLE_LEFT, bend: -0.16, color: "253,48,89" },
// //       { pole: POLE_LEFT, bend: 0.06, color: "253,48,89" },
// //       { pole: POLE_RIGHT, bend: 0.34, color: "66,203,240" },
// //       { pole: POLE_RIGHT, bend: 0.16, color: "66,203,240" },
// //       { pole: POLE_RIGHT, bend: -0.06, color: "66,203,240" },
// //     ].map((l) => {
// //       const path = document.createElementNS(SVG_NS, "path");
// //       path.setAttribute("fill", "none");
// //       path.setAttribute("stroke", `rgb(${l.color})`);
// //       path.setAttribute("stroke-width", "1.5");
// //       path.setAttribute("stroke-linecap", "round");
// //       path.setAttribute("stroke-dasharray", "2 9");
// //       field.appendChild(path);
// //       return { ...l, path };
// //     });

// //     const s = {
// //       seen: false,
// //       px: 0, // real pointer
// //       py: 0,
// //       mx: 0, // magnet
// //       my: 0,
// //       ang: 0,
// //       bx: 0, // button lean
// //       by: 0,
// //       lineA: 0, // visibility of the curvy lines
// //       magnetReady: false,
// //       magnetVisible: false,
// //       lastWave: 0,
// //     };

// //     gsap.set(magnet, { xPercent: -50, yPercent: -50, opacity: 0, scale: 0.5 });

// //     const smooth = (t: number) => t * t * (3 - 2 * t);

// //     // One small, see-through ring, like a ripple on water.
// //     function ring(x: number, y: number, delay: number, strength: number) {
// //       const el = document.createElement("span");
// //       Object.assign(el.style, {
// //         position: "absolute",
// //         left: `${x}px`,
// //         top: `${y}px`,
// //         width: `${WAVE_SIZE}px`,
// //         height: `${WAVE_SIZE}px`,
// //         marginLeft: `${-WAVE_SIZE / 2}px`,
// //         marginTop: `${-WAVE_SIZE / 2}px`,
// //         borderRadius: "9999px",
// //         border: "1px solid rgba(66, 203, 240, 0.45)",
// //         background:
// //           "radial-gradient(circle, rgba(66,203,240,0) 60%, rgba(66,203,240,0.12) 100%)",
// //       });
// //       waveLayer!.appendChild(el);
// //       gsap.fromTo(
// //         el,
// //         { scale: 0.3, opacity: strength * WAVE_ALPHA },
// //         {
// //           scale: WAVE_GROW,
// //           opacity: 0,
// //           duration: 1.6,
// //           delay,
// //           ease: "power1.out",
// //           onComplete: () => el.remove(),
// //         }
// //       );
// //     }

// //     function emitWave(x: number, y: number) {
// //       ring(x, y, 0, 1);
// //       ring(x, y, 0.25, 0.6);
// //     }

// //     function setMagnetVisible(visible: boolean) {
// //       if (s.magnetVisible === visible) return;
// //       s.magnetVisible = visible;
// //       gsap.to(magnet, {
// //         opacity: visible ? 1 : 0,
// //         scale: visible ? 1 : 0.5,
// //         duration: visible ? 0.35 : 0.22,
// //         ease: visible ? "back.out(1.6)" : "power2.in",
// //         overwrite: "auto",
// //       });
// //     }

// //     function onMove(e: PointerEvent) {
// //       s.px = e.clientX;
// //       s.py = e.clientY;
// //       s.seen = true;
// //     }

// //     function onLeaveWindow() {
// //       s.seen = false;
// //       setMagnetVisible(false);
// //     }

// //     let raf = 0;
// //     let last = performance.now();

// //     function tick(now: number) {
// //       raf = requestAnimationFrame(tick);
// //       const dt = Math.min((now - last) / 1000, 0.05);
// //       last = now;

// //       /* Button leans toward the mouse when it is near */
// //       const b = button!.getBoundingClientRect();
// //       const bcx = b.left + b.width / 2 - s.bx; // centre without the current lean
// //       const bcy = b.top + b.height / 2 - s.by;

// //       let tbx = 0;
// //       let tby = 0;
// //       if (s.seen) {
// //         const vx = s.px - bcx;
// //         const vy = s.py - bcy;
// //         const d = Math.hypot(vx, vy) || 1;
// //         const pull = d < PULL_RADIUS ? smooth(1 - d / PULL_RADIUS) : 0;
// //         tbx = (vx / d) * pull * BUTTON_MAX_SHIFT;
// //         tby = (vy / d) * pull * BUTTON_MAX_SHIFT;
// //       }
// //       const kb = 1 - Math.exp(-dt * 10);
// //       s.bx += (tbx - s.bx) * kb;
// //       s.by += (tby - s.by) * kb;
// //       gsap.set(button, { x: s.bx, y: s.by });

// //       let lineTarget = 0;

// //       if (s.seen) {
// //         /* Magnet: face the mouse, sit between card and mouse */
// //         const c = card!.getBoundingClientRect();
// //         const inside =
// //           s.px >= c.left && s.px <= c.right && s.py >= c.top && s.py <= c.bottom;
// //         setMagnetVisible(!inside);

// //         if (!inside) {
// //           const ccx = c.left + c.width / 2;
// //           const ccy = c.top + c.height / 2;
// //           const vx = s.px - ccx;
// //           const vy = s.py - ccy;
// //           const len = Math.hypot(vx, vy) || 1;

// //           // Where the line from card centre to mouse crosses the card edge.
// //           const t = Math.min(
// //             c.width / 2 / (Math.abs(vx) || 1e-6),
// //             c.height / 2 / (Math.abs(vy) || 1e-6)
// //           );
// //           const edgeDist = len * (1 - Math.min(t, 1));
// //           const offset = Math.max(
// //             0,
// //             Math.min(MAGNET_H / 2 + MAGNET_GAP, edgeDist - MAGNET_H / 2 - 10)
// //           );

// //           let tmx = ccx + vx * t + (vx / len) * offset;
// //           let tmy = ccy + vy * t + (vy / len) * offset;
// //           const half = MAGNET_H / 2;
// //           tmx = Math.min(Math.max(tmx, half), window.innerWidth - half);
// //           tmy = Math.min(Math.max(tmy, half), window.innerHeight - half);

// //           if (!s.magnetReady) {
// //             s.mx = tmx;
// //             s.my = tmy;
// //             s.magnetReady = true;
// //           } else {
// //             const km = 1 - Math.exp(-dt * 9);
// //             s.mx += (tmx - s.mx) * km;
// //             s.my += (tmy - s.my) * km;
// //           }

// //           const target =
// //             (Math.atan2(s.py - s.my, s.px - s.mx) * 180) / Math.PI - MAGNET_FACING;
// //           const delta = ((target - s.ang + 540) % 360) - 180; // shortest way round
// //           s.ang += delta * (1 - Math.exp(-dt * 12));

// //           gsap.set(magnet, { x: s.mx, y: s.my, rotation: s.ang });

// //           /* Curvy field lines: from each pole, bending toward the mouse */
// //           const rad = (s.ang * Math.PI) / 180;
// //           const cos = Math.cos(rad);
// //           const sin = Math.sin(rad);
// //           const dist = Math.hypot(s.px - s.mx, s.py - s.my);
// //           lineTarget = Math.max(0, Math.min(1, 1 - (dist - 140) / FIELD_RANGE));

// //           for (const l of lines) {
// //             const x0 = s.mx + l.pole.x * cos - l.pole.y * sin;
// //             const y0 = s.my + l.pole.x * sin + l.pole.y * cos;
// //             const dx = s.px - x0;
// //             const dy = s.py - y0;
// //             const d = Math.hypot(dx, dy) || 1;
// //             // Control point: halfway, pushed sideways so the line bows.
// //             const cx = x0 + dx * 0.5 + (-dy / d) * d * l.bend;
// //             const cy = y0 + dy * 0.5 + (dx / d) * d * l.bend;
// //             l.path.setAttribute("d", `M${x0},${y0} Q${cx},${cy} ${s.px},${s.py}`);
// //             // Dashes drift toward the mouse.
// //             l.path.setAttribute("stroke-dashoffset", String(-(now * 0.02) % 11));
// //           }

// //           /* Waves from the real mouse position */
// //           if (now - s.lastWave > WAVE_EVERY) {
// //             s.lastWave = now;
// //             emitWave(s.px, s.py);
// //           }
// //         }
// //       }

// //       s.lineA += (lineTarget - s.lineA) * (1 - Math.exp(-dt * 8));
// //       field!.style.opacity = String(s.lineA * 0.55);
// //     }

// //     window.addEventListener("pointermove", onMove);
// //     document.documentElement.addEventListener("mouseleave", onLeaveWindow);
// //     raf = requestAnimationFrame(tick);

// //     return () => {
// //       cancelAnimationFrame(raf);
// //       window.removeEventListener("pointermove", onMove);
// //       document.documentElement.removeEventListener("mouseleave", onLeaveWindow);
// //       gsap.killTweensOf([magnet, button]);
// //       waveLayer.replaceChildren();
// //       lines.forEach((l) => l.path.remove());
// //     };
// //   }, [small]);

// //   const googleButton = (compact: boolean) => (
// //     <button
// //       ref={compact ? undefined : buttonRef}
// //       type="button"
// //       onClick={handleGoogleLogin}
// //       disabled={busy}
// //       className={`flex w-full items-center justify-center rounded-xl bg-[#191919] font-medium text-white transition-colors hover:bg-black/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#42cbf0] disabled:cursor-not-allowed disabled:opacity-50 ${
// //         compact ? "gap-2 px-3 py-2.5 text-[13px]" : "mt-8 gap-3 px-4 py-4 text-sm"
// //       }`}
// //     >
// //       <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white">
// //         <GoogleIcon />
// //       </span>
// //       {googleLoading ? "Connecting..." : "Continue with Google"}
// //     </button>
// //   );

// //   /* ---------- Small screens: character presenting the login panel ---------- */
// //   if (small) {
// //     return (
// //       <main
// //         ref={pageRef}
// //         className="flex min-h-screen items-center justify-center bg-[#f4f2ed] px-4 py-10 text-[#191919]"
// //       >
// //         <div className="login-card w-full max-w-[400px]">
// //           <div className="relative">
// //             <img
// //               src={characterImg}
// //               alt=""
// //               draggable={false}
// //               className="block w-full select-none"
// //             />

// //             {/* Fits exactly inside the board in the picture */}
// //             <div
// //               className="absolute flex flex-col justify-center gap-2 px-[4%]"
// //               style={{ left: "21.7%", top: "63.5%", width: "76.1%", height: "37.8%" }}
// //             >
// //               {/* <h1 className="font-aldrich text-lg leading-tight">Welcome back</h1> */}
// //               <p className="text-[11px] leading-snug text-black/55">
// //                 Sign in to continue to Meet Pritam.
// //               </p>
// //               {googleButton(true)}
// //             </div>

// //             {/* Little emphasis strokes, like in the reference picture */}
// //             <svg
// //               aria-hidden="true"
// //               viewBox="0 0 40 40"
// //               className="pointer-events-none absolute -top-1 right-0 h-10 w-10"
// //             >
// //               <path d="M8 34 L4 22" stroke="#2563eb" strokeWidth="4" strokeLinecap="round" />
// //               <path d="M18 30 L13 18" stroke="#2563eb" strokeWidth="4" strokeLinecap="round" />
// //               <path d="M30 22 L22 13" stroke="#2563eb" strokeWidth="4" strokeLinecap="round" />
// //             </svg>
// //           </div>

// //           {error && (
// //             <p role="alert" className="mt-4 rounded-xl bg-black p-3 text-sm text-red-700">
// //               {error}
// //             </p>
// //           )}
// //         </div>
// //       </main>
// //     );
// //   }

// //   /* ---------- Larger screens: card, magnet, field lines, waves ---------- */
// //   return (
// //     <main
// //       ref={pageRef}
// //       className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#f4f2ed] px-4 py-10 text-[#191919]"
// //     >
// //       {/* Magnet sits behind the card, so it slides out from under its edge */}
// //       <img
// //         ref={magnetRef}
// //         src={magnetImg}
// //         alt=""
// //         aria-hidden="true"
// //         draggable={false}
// //         style={{ height: MAGNET_H, width: "auto" }}
// //         className="pointer-events-none fixed left-0 top-0 z-0 select-none opacity-0 drop-shadow-[0_10px_14px_rgba(0,0,0,0.18)]"
// //       />

// //       {/* Curvy magnetic lines between the magnet and the mouse */}
// //       <svg
// //         ref={fieldRef}
// //         aria-hidden="true"
// //         className="pointer-events-none fixed inset-0 z-[5] h-full w-full opacity-0"
// //       />

// //       <section
// //         ref={cardRef}
// //         className="login-card relative z-10 w-full max-w-sm rounded-2xl border border-black/10 bg-white p-8 shadow-xl shadow-black/5 sm:p-10"
// //       >
// //         <Link to="/" className="mb-8 inline-block font-aldrich text-xl tracking-wide">
// //           P.
// //         </Link>

// //         {/* <h1 className="font-aldrich text-3xl">Welcome back</h1> */}

// //         <p className="mt-2 text-sm text-black/55">
// //           Sign in with your Google account to continue to Meet Pritam.
// //         </p>

// //         {googleButton(false)}

// //         {error && (
// //           <p role="alert" className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">
// //             {error}
// //           </p>
// //         )}
// //       </section>

// //       {/* Waves (above everything, never blocks clicks) */}
// //       <div
// //         ref={waveLayerRef}
// //         aria-hidden="true"
// //         className="pointer-events-none fixed inset-0 z-[60]"
// //       />
// //     </main>
// //   );
// // }

// // function getLoginDestination(state: unknown): To {
// //   if (
// //     typeof state === "object" &&
// //     state !== null &&
// //     "from" in state &&
// //     typeof state.from === "object" &&
// //     state.from !== null &&
// //     "pathname" in state.from &&
// //     typeof state.from.pathname === "string"
// //   ) {
// //     const from = state.from as { pathname: string; search?: string; hash?: string };

// //     return {
// //       pathname: from.pathname,
// //       search: from.search ?? "",
// //       hash: from.hash ?? "",
// //     };
// //   }

// //   return "/dashboard";
// // }

// // function GoogleIcon() {
// //   return (
// //     <svg width="16" height="16" viewBox="0 0 48 48" aria-hidden="true">
// //       <path
// //         fill="#EA4335"
// //         d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5Z"
// //       />
// //       <path
// //         fill="#4285F4"
// //         d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.75 7.18l7.72 5.99c4.51-4.18 7.07-10.33 7.07-17.64Z"
// //       />
// //       <path
// //         fill="#FBBC05"
// //         d="M10.53 28.59A14.4 14.4 0 0 1 9.75 24c0-1.59.27-3.13.76-4.59l-7.98-6.19A23.93 23.93 0 0 0 0 24c0 3.87.93 7.52 2.56 10.78l7.97-6.19Z"
// //       />
// //       <path
// //         fill="#34A853"
// //         d="M24 48c6.48 0 11.93-2.13 15.91-5.81l-7.72-5.99c-2.14 1.45-4.89 2.3-8.19 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48Z"
// //       />
// //     </svg>
// //   );
// // }



























// import { useEffect, useRef, useState } from "react";
// import { Link, useLocation, useNavigate, type To } from "react-router-dom";
// import gsap from "gsap";
// import { useGSAP } from "@gsap/react";

// import { useAppDispatch, useAppSelector } from "../../store/hooks";
// import { loginWithGoogle } from "../../features/auth/authThunks";
// // Put both pictures in src/assets (adjust the paths if needed).
// import magnetImg from "./magnet2.png";
// import characterImg from "./login-character.png";

// gsap.registerPlugin(useGSAP);

// /* ---- Tuning knobs -------------------------------------------------- */
// const SMALL_SCREEN = "(max-width: 767px)"; // below this, show the character

// const MAGNET_H = 170; // px, display height of the magnet picture
// const MAGNET_GAP = 14; // px between card edge and magnet
// // Direction the poles point in the picture, in degrees
// // (0 = right, 90 = down, -90 = up). In this artwork they point up, tilted right.
// const MAGNET_FACING = -72;

// const PULL_RADIUS = 280; // px: how far from the button its pull starts
// const BUTTON_MAX_SHIFT = 14; // px: how far the button leans toward the mouse

// // Point on the magnet's pole face the ghost pointers fly into,
// // measured from the picture's centre, in px at MAGNET_H = 170.
// const MAGNET_FACE = { x: 17, y: -58 };

// const GHOST_CYCLE = 1.5; // seconds a ghost pointer takes to fly into the magnet
// const GHOST_ALPHA = 0.9; // 0..1, how visible a ghost pointer gets
// const GHOST_MIN_DIST = 70; // px: no ghosts when the mouse is this close to the magnet
// const FAST_SPEED = 5100; // px/s: faster than this and the ghosts vanish
// const SLOW_SPEED = 900; // px/s: slower than this and they start again
// /* -------------------------------------------------------------------- */

// function useSmallScreen() {
//   const [small, setSmall] = useState(
//     () => typeof window !== "undefined" && window.matchMedia(SMALL_SCREEN).matches
//   );

//   useEffect(() => {
//     const mq = window.matchMedia(SMALL_SCREEN);
//     const update = () => setSmall(mq.matches);
//     update();
//     mq.addEventListener("change", update);
//     return () => mq.removeEventListener("change", update);
//   }, []);

//   return small;
// }

// export default function Login() {
//   const dispatch = useAppDispatch();
//   const navigate = useNavigate();
//   const location = useLocation();
//   const small = useSmallScreen();

//   const pageRef = useRef<HTMLElement>(null);
//   const cardRef = useRef<HTMLElement>(null);
//   const buttonRef = useRef<HTMLButtonElement>(null);
//   const magnetRef = useRef<HTMLImageElement>(null);
//   const ghostRefs = useRef<(SVGSVGElement | null)[]>([]);

//   const { loading, error } = useAppSelector((state) => state.auth);
//   const [googleLoading, setGoogleLoading] = useState(false);

//   const destination = getLoginDestination(location.state);
//   const busy = loading || googleLoading;

//   async function handleGoogleLogin() {
//     if (busy) return;
//     setGoogleLoading(true);

//     try {
//       await dispatch(loginWithGoogle()).unwrap();
//       navigate(destination, { replace: true });
//     } catch {
//       // Redux stores the error.
//     } finally {
//       setGoogleLoading(false);
//     }
//   }

//   /* Entrance (card on desktop, character on small screens) */
//   useGSAP(
//     () => {
//       gsap.from(".login-card", {
//         y: 25,
//         opacity: 0,
//         filter: "blur(6px)",
//         duration: 0.7,
//         ease: "power3.out",
//       });
//     },
//     { scope: pageRef, dependencies: [small] }
//   );

//   /* Magnet, leaning button and ghost pointers (desktop only) */
//   useEffect(() => {
//     if (small) return;

//     const card = cardRef.current;
//     const button = buttonRef.current;
//     const magnet = magnetRef.current;
//     const ghostEls = ghostRefs.current.filter(
//       (el): el is SVGSVGElement => el !== null
//     );
//     if (!card || !button || !magnet || ghostEls.length === 0) return;

//     // Only on devices with a real mouse, and only if motion is welcome.
//     const fine = window.matchMedia("(pointer: fine)").matches;
//     const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
//     if (!fine || reduced) return;

//     const s = {
//       seen: false,
//       px: 0, // real pointer
//       py: 0,
//       lastPx: 0,
//       lastPy: 0,
//       speed: 0, // smoothed pointer speed, px/s
//       fast: false,
//       gate: 0, // 0..1, fades the ghosts in and out
//       mx: 0, // magnet
//       my: 0,
//       ang: 0,
//       bx: 0, // button lean
//       by: 0,
//       magnetReady: false,
//       magnetVisible: false,
//     };

//     const ghosts = ghostEls.map((el, i) => ({
//       el,
//       active: false,
//       p: 0, // 0 = at the mouse, 1 = inside the magnet
//       sx: 0, // where this flight started
//       sy: 0,
//       wait: (i * GHOST_CYCLE) / ghostEls.length, // staggers the ghosts
//       stagger: (i * GHOST_CYCLE) / ghostEls.length,
//     }));

//     gsap.set(magnet, { xPercent: -50, yPercent: -50, opacity: 0, scale: 0.5 });
//     gsap.set(ghostEls, { opacity: 0, transformOrigin: "0 0" });

//     const smooth = (t: number) => t * t * (3 - 2 * t);

//     function setMagnetVisible(visible: boolean) {
//       if (s.magnetVisible === visible) return;
//       s.magnetVisible = visible;
//       gsap.to(magnet, {
//         opacity: visible ? 1 : 0,
//         scale: visible ? 1 : 0.5,
//         duration: visible ? 0.35 : 0.22,
//         ease: visible ? "back.out(1.6)" : "power2.in",
//         overwrite: "auto",
//       });
//     }

//     function onMove(e: PointerEvent) {
//       s.px = e.clientX;
//       s.py = e.clientY;
//       if (!s.seen) {
//         s.seen = true;
//         s.lastPx = s.px;
//         s.lastPy = s.py;
//       }
//     }

//     function onLeaveWindow() {
//       s.seen = false;
//       setMagnetVisible(false);
//     }

//     let raf = 0;
//     let last = performance.now();

//     function tick(now: number) {
//       raf = requestAnimationFrame(tick);
//       const dt = Math.min((now - last) / 1000, 0.05);
//       last = now;
//       if (dt <= 0) return;

//       /* Mouse speed (smoothed), with a gap between "fast" and "slow" */
//       const inst = Math.hypot(s.px - s.lastPx, s.py - s.lastPy) / dt;
//       s.lastPx = s.px;
//       s.lastPy = s.py;
//       s.speed += (inst - s.speed) * (1 - Math.exp(-dt * 14));
//       if (s.speed > FAST_SPEED) s.fast = true;
//       else if (s.speed < SLOW_SPEED) s.fast = false;

//       /* Button leans toward the mouse when it is near */
//       const b = button!.getBoundingClientRect();
//       const bcx = b.left + b.width / 2 - s.bx; // centre without the current lean
//       const bcy = b.top + b.height / 2 - s.by;

//       let tbx = 0;
//       let tby = 0;
//       if (s.seen) {
//         const vx = s.px - bcx;
//         const vy = s.py - bcy;
//         const d = Math.hypot(vx, vy) || 1;
//         const pull = d < PULL_RADIUS ? smooth(1 - d / PULL_RADIUS) : 0;
//         tbx = (vx / d) * pull * BUTTON_MAX_SHIFT;
//         tby = (vy / d) * pull * BUTTON_MAX_SHIFT;
//       }
//       const kb = 1 - Math.exp(-dt * 10);
//       s.bx += (tbx - s.bx) * kb;
//       s.by += (tby - s.by) * kb;
//       gsap.set(button, { x: s.bx, y: s.by });

//       let allowed = false;
//       let tx = 0; // where the magnet's face is right now
//       let ty = 0;

//       if (s.seen) {
//         /* Magnet: face the mouse, sit between card and mouse */
//         const c = card!.getBoundingClientRect();
//         const inside =
//           s.px >= c.left && s.px <= c.right && s.py >= c.top && s.py <= c.bottom;
//         setMagnetVisible(!inside);

//         if (!inside) {
//           const ccx = c.left + c.width / 2;
//           const ccy = c.top + c.height / 2;
//           const vx = s.px - ccx;
//           const vy = s.py - ccy;
//           const len = Math.hypot(vx, vy) || 1;

//           // Where the line from card centre to mouse crosses the card edge.
//           const t = Math.min(
//             c.width / 2 / (Math.abs(vx) || 1e-6),
//             c.height / 2 / (Math.abs(vy) || 1e-6)
//           );
//           const edgeDist = len * (1 - Math.min(t, 1));
//           const offset = Math.max(
//             0,
//             Math.min(MAGNET_H / 2 + MAGNET_GAP, edgeDist - MAGNET_H / 2 - 10)
//           );

//           let tmx = ccx + vx * t + (vx / len) * offset;
//           let tmy = ccy + vy * t + (vy / len) * offset;
//           const half = MAGNET_H / 2;
//           tmx = Math.min(Math.max(tmx, half), window.innerWidth - half);
//           tmy = Math.min(Math.max(tmy, half), window.innerHeight - half);

//           if (!s.magnetReady) {
//             s.mx = tmx;
//             s.my = tmy;
//             s.magnetReady = true;
//           } else {
//             const km = 1 - Math.exp(-dt * 9);
//             s.mx += (tmx - s.mx) * km;
//             s.my += (tmy - s.my) * km;
//           }

//           const target =
//             (Math.atan2(s.py - s.my, s.px - s.mx) * 180) / Math.PI - MAGNET_FACING;
//           const delta = ((target - s.ang + 540) % 360) - 180; // shortest way round
//           s.ang += delta * (1 - Math.exp(-dt * 12));

//           gsap.set(magnet, { x: s.mx, y: s.my, rotation: s.ang });

//           // The magnet's pole face, after rotation.
//           const rad = (s.ang * Math.PI) / 180;
//           const cos = Math.cos(rad);
//           const sin = Math.sin(rad);
//           tx = s.mx + MAGNET_FACE.x * cos - MAGNET_FACE.y * sin;
//           ty = s.my + MAGNET_FACE.x * sin + MAGNET_FACE.y * cos;

//           allowed =
//             !s.fast && Math.hypot(s.px - tx, s.py - ty) > GHOST_MIN_DIST;
//         }
//       }

//       /* Ghost pointers: leave the mouse, get pulled into the magnet */
//       s.gate += ((allowed ? 1 : 0) - s.gate) * (1 - Math.exp(-dt * (allowed ? 10 : 24)));

//       for (const g of ghosts) {
//         if (!allowed) {
//           // Vanish; the next flight will start again from the mouse.
//           if (s.gate < 0.02) {
//             g.active = false;
//             g.wait = g.stagger;
//           }
//         } else if (!g.active) {
//           g.wait -= dt;
//           if (g.wait <= 0) {
//             g.active = true;
//             g.p = 0;
//             g.sx = s.px;
//             g.sy = s.py;
//           }
//         }

//         if (!g.active) {
//           gsap.set(g.el, { opacity: 0 });
//           continue;
//         }

//         g.p += dt / GHOST_CYCLE;
//         if (g.p >= 1) {
//           g.active = false; // starts again from the mouse's current spot
//           g.wait = 0;
//           gsap.set(g.el, { opacity: 0.4 });
//           continue;
//         }

//         const e = Math.pow(g.p, 2.2); // speeds up as it is pulled in
//         const fadeIn = Math.min(g.p / 0.15, 1);
//         const fadeOut = Math.min((1 - g.p) / 0.25, 1);

//         gsap.set(g.el, {
//           x: g.sx + (tx - g.sx) * e,
//           y: g.sy + (ty - g.sy) * e,
//           scale: 1 - 0.55 * smooth(g.p),
//           opacity: GHOST_ALPHA * fadeIn * fadeOut * s.gate,
//         });
//       }
//     }

//     window.addEventListener("pointermove", onMove);
//     document.documentElement.addEventListener("mouseleave", onLeaveWindow);
//     raf = requestAnimationFrame(tick);

//     return () => {
//       cancelAnimationFrame(raf);
//       window.removeEventListener("pointermove", onMove);
//       document.documentElement.removeEventListener("mouseleave", onLeaveWindow);
//       gsap.killTweensOf([magnet, button]);
//     };
//   }, [small]);

//   const googleButton = (compact: boolean) => (
//     <button
//       ref={compact ? undefined : buttonRef}
//       type="button"
//       onClick={handleGoogleLogin}
//       disabled={busy}
//       className={`flex w-full items-center justify-center rounded-xl bg-[#191919] font-medium text-white transition-colors hover:bg-black/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#42cbf0] disabled:cursor-not-allowed disabled:opacity-50 ${
//         compact ? "gap-2 px-3 py-2.5 text-[13px]" : "mt-8 gap-3 px-4 py-4 text-sm"
//       }`}
//     >
//       <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white">
//         <GoogleIcon />
//       </span>
//       {googleLoading ? "Connecting..." : "Continue with Google"}
//     </button>
//   );

//   /* ---------- Small screens: character presenting the login panel ---------- */
//   if (small) {
//     return (
//       <main
//         ref={pageRef}
//         className="flex min-h-screen items-center justify-center bg-[#f4f2ed] px-4 py-10 text-[#191919]"
//       >
//         <div className="login-card w-full max-w-[400px]">
//           <div className="relative">
//             <img
//               src={characterImg}
//               alt=""
//               draggable={false}
//               className="block w-full select-none"
//             />

//             {/* Fits exactly inside the board in the picture */}
//             <div
//               className="absolute flex flex-col justify-center gap-2 px-[4%]"
//               style={{ left: "21.7%", top: "59.5%", width: "76.1%", height: "37.8%" }}
//             >
//               <h1 className="font-aldrich text-lg leading-tight">Welcome back</h1>
//               <p className="text-[11px] leading-snug text-black/55">
//                 Sign in to continue to Meet Pritam.
//               </p>
//               {googleButton(true)}
//             </div>

//             {/* Little emphasis strokes, like in the reference picture */}
//             <svg
//               aria-hidden="true"
//               viewBox="0 0 40 40"
//               className="pointer-events-none absolute -top-1 right-0 h-10 w-10"
//             >
//               <path d="M8 34 L4 22" stroke="#2563eb" strokeWidth="4" strokeLinecap="round" />
//               <path d="M18 30 L13 18" stroke="#2563eb" strokeWidth="4" strokeLinecap="round" />
//               <path d="M30 22 L22 13" stroke="#2563eb" strokeWidth="4" strokeLinecap="round" />
//             </svg>
//           </div>

//           {error && (
//             <p role="alert" className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">
//               {error}
//             </p>
//           )}
//         </div>
//       </main>
//     );
//   }

//   /* ---------- Larger screens: card, magnet, ghost pointers ---------- */
//   return (
//     <main
//       ref={pageRef}
//       className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#f4f2ed] px-4 py-10 text-[#191919]"
//     >
//       {/* Magnet sits behind the card, so it slides out from under its edge */}
//       <img
//         ref={magnetRef}
//         src={magnetImg}
//         alt=""
//         aria-hidden="true"
//         draggable={false}
//         style={{ height: MAGNET_H, width: "auto" }}
//         className="pointer-events-none fixed left-0 top-0 z-0 select-none opacity-0 drop-shadow-[0_10px_14px_rgba(0,0,0,0.18)]"
//       />

//       <section
//         ref={cardRef}
//         className="login-card relative z-10 w-full max-w-sm rounded-2xl border border-black/10 bg-white p-8 shadow-xl shadow-black/5 sm:p-10"
//       >
//         <Link to="/" className="mb-8 inline-block font-aldrich text-xl tracking-wide">
//           P.
//         </Link>

//         <h1 className="font-aldrich text-3xl">Welcome back</h1>

//         <p className="mt-2 text-sm text-black/55">
//           Sign in with your Google account to continue to Meet Pritam.
//         </p>

//         {googleButton(false)}

//         {error && (
//           <p role="alert" className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">
//             {error}
//           </p>
//         )}
//       </section>

//       {/* Ghost pointers that fly from the mouse into the magnet.
//           Above everything, never blocks clicks. */}
//       <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[60]">
//         {[0, 1].map((i) => (
//           <svg
//             key={i}
//             ref={(el) => {
//               ghostRefs.current[i] = el;
//             }}
//             width="14"
//             height="20"
//             viewBox="0 0 14 20"
//             className="absolute left-0 top-0 opacity-0 drop-shadow-[0_0_5px_rgba(66,203,240,0.35)]"
//           >
//             <defs>
//               <linearGradient id={`ghost-grad-${i}`} x1="0" y1="0" x2="1" y2="1">
//                 <stop offset="0" stopColor="#fd3059" />
//                 <stop offset="1" stopColor="#42cbf0" />
//               </linearGradient>
//             </defs>
//             <path
//               d="M0.8 0.8 L0.8 16.4 L4.8 12.7 L7.5 18.9 L10 17.8 L7.3 11.7 L12.6 11.7 Z"
//               fill={`url(#ghost-grad-${i})`}
//               stroke="rgba(25,25,25,0.25)"
//               strokeWidth="0.8"
//               strokeLinejoin="round"
//             />
//           </svg>
//         ))}
//       </div>
//     </main>
//   );
// }

// function getLoginDestination(state: unknown): To {
//   if (
//     typeof state === "object" &&
//     state !== null &&
//     "from" in state &&
//     typeof state.from === "object" &&
//     state.from !== null &&
//     "pathname" in state.from &&
//     typeof state.from.pathname === "string"
//   ) {
//     const from = state.from as { pathname: string; search?: string; hash?: string };

//     return {
//       pathname: from.pathname,
//       search: from.search ?? "",
//       hash: from.hash ?? "",
//     };
//   }

//   return "/dashboard";
// }

// function GoogleIcon() {
//   return (
//     <svg width="16" height="16" viewBox="0 0 48 48" aria-hidden="true">
//       <path
//         fill="#EA4335"
//         d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5Z"
//       />
//       <path
//         fill="#4285F4"
//         d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.75 7.18l7.72 5.99c4.51-4.18 7.07-10.33 7.07-17.64Z"
//       />
//       <path
//         fill="#FBBC05"
//         d="M10.53 28.59A14.4 14.4 0 0 1 9.75 24c0-1.59.27-3.13.76-4.59l-7.98-6.19A23.93 23.93 0 0 0 0 24c0 3.87.93 7.52 2.56 10.78l7.97-6.19Z"
//       />
//       <path
//         fill="#34A853"
//         d="M24 48c6.48 0 11.93-2.13 15.91-5.81l-7.72-5.99c-2.14 1.45-4.89 2.3-8.19 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48Z"
//       />
//     </svg>
//   );
// }





























import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate, type To } from "react-router-dom";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import myImage from '../../../public/images/boy.png';


import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { loginWithGoogle } from "../../features/auth/authThunks";
// Put both pictures in src/assets (adjust the paths if needed).
import magnetImg from "./magnet2.png";
// import magnetImg from "../../assets/magnet2.png";

// import characterImg from "../../assets/login-character2.png";
import characterImg from "./login-character2.png";


gsap.registerPlugin(useGSAP);

/* ---- Tuning knobs -------------------------------------------------- */
const SMALL_SCREEN = "(max-width: 767px)"; // below this, show the character

const MAGNET_H = 170; // px, display height of the magnet picture
const MAGNET_GAP = 14; // px between card edge and magnet
// Direction the poles point in the picture, in degrees
// (0 = right, 90 = down, -90 = up). In this artwork they point up, tilted right.
const MAGNET_FACING = -72;

const PULL_RADIUS = 280; // px: how far from the button its pull starts
const BUTTON_MAX_SHIFT = 14; // px: how far the button leans toward the mouse

// Point on the magnet's pole face the ghost pointers fly into,
// measured from the picture's centre, in px at MAGNET_H = 170.
const MAGNET_FACE = { x: 17, y: -58 };

const GHOST_CYCLE = 1.5; // seconds a ghost pointer takes to fly into the magnet
const GHOST_ALPHA = 0.7; // 0..1, how visible a ghost pointer gets
const GHOST_MIN_DIST = 70; // px: no ghosts when the mouse is this close to the magnet
const FAST_SPEED = 1100; // px/s: faster than this and the ghosts vanish
const SLOW_SPEED = 500; // px/s: slower than this and they start again
/* -------------------------------------------------------------------- */

function useSmallScreen() {
  const [small, setSmall] = useState(
    () => typeof window !== "undefined" && window.matchMedia(SMALL_SCREEN).matches
  );

  useEffect(() => {
    const mq = window.matchMedia(SMALL_SCREEN);
    const update = () => setSmall(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return small;
}

export default function Login() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const small = useSmallScreen();

  const pageRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const magnetRef = useRef<HTMLImageElement>(null);
  const ghostRefs = useRef<(SVGSVGElement | null)[]>([]);

  const { loading, error } = useAppSelector((state) => state.auth);
  const [googleLoading, setGoogleLoading] = useState(false);

  const destination = getLoginDestination(location.state);
  const busy = loading || googleLoading;

  async function handleGoogleLogin() {
    if (busy) return;
    setGoogleLoading(true);

    try {
      await dispatch(loginWithGoogle()).unwrap();
      navigate(destination, { replace: true });
    } catch {
      // Redux stores the error.
    } finally {
      setGoogleLoading(false);
    }
  }

  /* Entrance (card on desktop, character on small screens) */
  useGSAP(
    () => {
      gsap.from(".login-card", {
        y: 25,
        opacity: 0,
        filter: "blur(6px)",
        duration: 0.7,
        ease: "power3.out",
      });
    },
    { scope: pageRef, dependencies: [small] }
  );

  /* Magnet, leaning button and ghost pointers (desktop only) */
  useEffect(() => {
    if (small) return;

    const card = cardRef.current;
    const button = buttonRef.current;
    const magnet = magnetRef.current;
    const ghostEls = ghostRefs.current.filter(
      (el): el is SVGSVGElement => el !== null
    );
    if (!card || !button || !magnet || ghostEls.length === 0) return;

    // Only on devices with a real mouse, and only if motion is welcome.
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;

    const s = {
      seen: false,
      px: 0, // real pointer
      py: 0,
      lastPx: 0,
      lastPy: 0,
      speed: 0, // smoothed pointer speed, px/s
      fast: false,
      gate: 0, // 0..1, fades the ghosts in and out
      mx: 0, // magnet
      my: 0,
      ang: 0,
      bx: 0, // button lean
      by: 0,
      magnetReady: false,
      magnetVisible: false,
    };

    const ghosts = ghostEls.map((el, i) => ({
      el,
      active: false,
      p: 0, // 0 = at the mouse, 1 = inside the magnet
      sx: 0, // where this flight started
      sy: 0,
      wait: (i * GHOST_CYCLE) / ghostEls.length, // staggers the ghosts
      stagger: (i * GHOST_CYCLE) / ghostEls.length,
    }));

    gsap.set(magnet, { xPercent: -50, yPercent: -50, opacity: 0, scale: 0.5 });
    gsap.set(ghostEls, { opacity: 0, transformOrigin: "0 0" });

    const smooth = (t: number) => t * t * (3 - 2 * t);

    function setMagnetVisible(visible: boolean) {
      if (s.magnetVisible === visible) return;
      s.magnetVisible = visible;
      gsap.to(magnet, {
        opacity: visible ? 1 : 0,
        scale: visible ? 1 : 0.5,
        duration: visible ? 0.35 : 0.22,
        ease: visible ? "back.out(1.6)" : "power2.in",
        overwrite: "auto",
      });
    }

    function onMove(e: PointerEvent) {
      s.px = e.clientX;
      s.py = e.clientY;
      if (!s.seen) {
        s.seen = true;
        s.lastPx = s.px;
        s.lastPy = s.py;
      }
    }

    function onLeaveWindow() {
      s.seen = false;
      setMagnetVisible(false);
    }

    let raf = 0;
    let last = performance.now();

    function tick(now: number) {
      raf = requestAnimationFrame(tick);
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (dt <= 0) return;

      /* Mouse speed (smoothed), with a gap between "fast" and "slow" */
      const inst = Math.hypot(s.px - s.lastPx, s.py - s.lastPy) / dt;
      s.lastPx = s.px;
      s.lastPy = s.py;
      s.speed += (inst - s.speed) * (1 - Math.exp(-dt * 14));
      if (s.speed > FAST_SPEED) s.fast = true;
      else if (s.speed < SLOW_SPEED) s.fast = false;

      /* Button leans toward the mouse when it is near */
      const b = button!.getBoundingClientRect();
      const bcx = b.left + b.width / 2 - s.bx; // centre without the current lean
      const bcy = b.top + b.height / 2 - s.by;

      let tbx = 0;
      let tby = 0;
      if (s.seen) {
        const vx = s.px - bcx;
        const vy = s.py - bcy;
        const d = Math.hypot(vx, vy) || 1;
        const pull = d < PULL_RADIUS ? smooth(1 - d / PULL_RADIUS) : 0;
        tbx = (vx / d) * pull * BUTTON_MAX_SHIFT;
        tby = (vy / d) * pull * BUTTON_MAX_SHIFT;
      }
      const kb = 1 - Math.exp(-dt * 10);
      s.bx += (tbx - s.bx) * kb;
      s.by += (tby - s.by) * kb;
      gsap.set(button, { x: s.bx, y: s.by });

      let allowed = false;
      let tx = 0; // where the magnet's face is right now
      let ty = 0;

      if (s.seen) {
        /* Magnet: face the mouse, sit between card and mouse */
        const c = card!.getBoundingClientRect();
        const inside =
          s.px >= c.left && s.px <= c.right && s.py >= c.top && s.py <= c.bottom;
        setMagnetVisible(!inside);

        if (!inside) {
          const ccx = c.left + c.width / 2;
          const ccy = c.top + c.height / 2;
          const vx = s.px - ccx;
          const vy = s.py - ccy;
          const len = Math.hypot(vx, vy) || 1;

          // Where the line from card centre to mouse crosses the card edge.
          const t = Math.min(
            c.width / 2 / (Math.abs(vx) || 1e-6),
            c.height / 2 / (Math.abs(vy) || 1e-6)
          );
          const edgeDist = len * (1 - Math.min(t, 1));
          const offset = Math.max(
            0,
            Math.min(MAGNET_H / 2 + MAGNET_GAP, edgeDist - MAGNET_H / 2 - 10)
          );

          let tmx = ccx + vx * t + (vx / len) * offset;
          let tmy = ccy + vy * t + (vy / len) * offset;
          const half = MAGNET_H / 2;
          tmx = Math.min(Math.max(tmx, half), window.innerWidth - half);
          tmy = Math.min(Math.max(tmy, half), window.innerHeight - half);

          if (!s.magnetReady) {
            s.mx = tmx;
            s.my = tmy;
            s.magnetReady = true;
          } else {
            const km = 1 - Math.exp(-dt * 9);
            s.mx += (tmx - s.mx) * km;
            s.my += (tmy - s.my) * km;
          }

          const target =
            (Math.atan2(s.py - s.my, s.px - s.mx) * 180) / Math.PI - MAGNET_FACING;
          const delta = ((target - s.ang + 540) % 360) - 180; // shortest way round
          s.ang += delta * (1 - Math.exp(-dt * 12));

          gsap.set(magnet, { x: s.mx, y: s.my, rotation: s.ang });

          // The magnet's pole face, after rotation.
          const rad = (s.ang * Math.PI) / 180;
          const cos = Math.cos(rad);
          const sin = Math.sin(rad);
          tx = s.mx + MAGNET_FACE.x * cos - MAGNET_FACE.y * sin;
          ty = s.my + MAGNET_FACE.x * sin + MAGNET_FACE.y * cos;

          allowed =
            !s.fast && Math.hypot(s.px - tx, s.py - ty) > GHOST_MIN_DIST;
        }
      }

      /* Ghost pointers: leave the mouse, get pulled into the magnet */
      s.gate += ((allowed ? 1 : 0) - s.gate) * (1 - Math.exp(-dt * (allowed ? 10 : 24)));

      for (const g of ghosts) {
        if (!allowed) {
          // Vanish; the next flight will start again from the mouse.
          if (s.gate < 0.02) {
            g.active = false;
            g.wait = g.stagger;
          }
        } else if (!g.active) {
          g.wait -= dt;
          if (g.wait <= 0) {
            g.active = true;
            g.p = 0;
            g.sx = s.px;
            g.sy = s.py;
          }
        }

        if (!g.active) {
          gsap.set(g.el, { opacity: 0 });
          continue;
        }

        g.p += dt / GHOST_CYCLE;
        if (g.p >= 1) {
          g.active = false; // starts again from the mouse's current spot
          g.wait = 0;
          gsap.set(g.el, { opacity: 0 });
          continue;
        }

        const e = Math.pow(g.p, 2.2); // speeds up as it is pulled in
        const fadeIn = Math.min(g.p / 0.15, 1);
        const fadeOut = Math.min((1 - g.p) / 0.25, 1);

        gsap.set(g.el, {
          x: g.sx + (tx - g.sx) * e,
          y: g.sy + (ty - g.sy) * e,
          scale: 1 - 0.55 * smooth(g.p),
          opacity: GHOST_ALPHA * fadeIn * fadeOut * s.gate,
        });
      }
    }

    window.addEventListener("pointermove", onMove);
    document.documentElement.addEventListener("mouseleave", onLeaveWindow);
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("mouseleave", onLeaveWindow);
      gsap.killTweensOf([magnet, button]);
    };
  }, [small]);

  const googleButton = (compact: boolean) => (
    <button
      ref={compact ? undefined : buttonRef}
      type="button"
      onClick={handleGoogleLogin}
      disabled={busy}
      className={`flex w-full items-center justify-center rounded-xl bg-[#191919] font-medium text-white transition-colors hover:bg-black/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#42cbf0] disabled:cursor-not-allowed disabled:opacity-50 ${
        compact ? "gap-2 px-3 py-2.5 text-[13px]" : "mt-8 gap-3 px-4 py-4 text-sm"
      }`}
    >
      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white">
        <GoogleIcon />
      </span>
      {googleLoading ? "Connecting..." : "Continue with Google"}
    </button>
  );

  /* ---------- Small screens: character presenting the login panel ---------- */
  if (small) {
    return (
      <main
        ref={pageRef}
        className="flex min-h-screen items-center justify-center bg-[#f4f2ed] px-4 py-10 text-[#191919]"
      >
        <div className="login-card w-full max-w-[400px]">
          <div className="relative">
            <img
              src={characterImg}
              alt=""
              draggable={false}
              className="block w-full select-none"
            />

            {/* Sits inside the panel, below his hands so the pointing finger stays clear */}
            <div
              className="absolute flex flex-col justify-center gap-2"
              style={{ left: "16.4%", top: "67.7%", width: "77.8%", height: "25.9%" }}
            >
              <h1 className="text-center font-aldrich text-base leading-tight">
                Login to Pritam book
              </h1>
              {googleButton(true)}
            </div>
          </div>

          {/* <p className="mt-5 text-center text-sm text-black/55">
            Sign in to continue to Meet Pritam.
          </p> */}

          {error && (
            <p role="alert" className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">
              {error}
            </p>
          )}
        </div>
      </main>
    );
  }

  /* ---------- Larger screens: card, magnet, ghost pointers ---------- */
  return (
    <main
      ref={pageRef}
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#f4f2ed] px-4 py-10 text-[#191919]"
    >
      {/* Magnet sits behind the card, so it slides out from under its edge */}
      <img
        ref={magnetRef}
        src={magnetImg}
        alt=""
        aria-hidden="true"
        draggable={false}
        style={{ height: MAGNET_H, width: "auto" }}
        className="pointer-events-none fixed left-0 top-0 z-0 select-none opacity-0 drop-shadow-[0_10px_14px_rgba(0,0,0,0.18)]"
      />

      <section
        ref={cardRef}
        className="login-card relative z-10 w-full max-w-sm rounded-2xl border border-black/10 bg-white p-8 shadow-xl shadow-black/5 sm:p-10"
      >
        <Link to="/" className="mb-8 inline-block font-aldrich text-xl tracking-wide">
          <img src={myImage} alt="pritambook" />
        </Link>

        <h1 className="font-aldrich text-3xl">Welcome back</h1>

        <p className="mt-2 text-sm text-black/55">
          Sign in with your Google account to continue to Pritam book.
        </p>

        {googleButton(false)}

        {error && (
          <p role="alert" className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">
            {error}
          </p>
        )}
      </section>

      {/* Ghost pointers that fly from the mouse into the magnet.
          Above everything, never blocks clicks. */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[60]">
        {[0, 1].map((i) => (
          <svg
            key={i}
            ref={(el) => {
              ghostRefs.current[i] = el;
            }}
            width="14"
            height="20"
            viewBox="0 0 14 20"
            className="absolute left-0 top-0 opacity-0"
          >
            <path
              d="M0.8 0.8 L0.8 16.4 L4.8 12.7 L7.5 18.9 L10 17.8 L7.3 11.7 L12.6 11.7 Z"
              fill="#191919"
              fillOpacity="0.28"
              stroke="#191919"
              strokeOpacity="0.45"
              strokeWidth="0.8"
              strokeLinejoin="round"
            />
          </svg>
        ))}
      </div>
    </main>
  );
}

function getLoginDestination(state: unknown): To {
  if (
    typeof state === "object" &&
    state !== null &&
    "from" in state &&
    typeof state.from === "object" &&
    state.from !== null &&
    "pathname" in state.from &&
    typeof state.from.pathname === "string"
  ) {
    const from = state.from as { pathname: string; search?: string; hash?: string };

    return {
      pathname: from.pathname,
      search: from.search ?? "",
      hash: from.hash ?? "",
    };
  }

  return "/dashboard";
}

function GoogleIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 48 48" aria-hidden="true">
      <path
        fill="#EA4335"
        d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5Z"
      />
      <path
        fill="#4285F4"
        d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.75 7.18l7.72 5.99c4.51-4.18 7.07-10.33 7.07-17.64Z"
      />
      <path
        fill="#FBBC05"
        d="M10.53 28.59A14.4 14.4 0 0 1 9.75 24c0-1.59.27-3.13.76-4.59l-7.98-6.19A23.93 23.93 0 0 0 0 24c0 3.87.93 7.52 2.56 10.78l7.97-6.19Z"
      />
      <path
        fill="#34A853"
        d="M24 48c6.48 0 11.93-2.13 15.91-5.81l-7.72-5.99c-2.14 1.45-4.89 2.3-8.19 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48Z"
      />
    </svg>
  );
}