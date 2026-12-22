import { useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

// Put the picture at src/assets/book-me.png (adjust the path if needed).
import bookMeImg from "./book-me.png";

gsap.registerPlugin(useGSAP);

const BOOKING_PATH = "/book-my-time";

export default function BookMeButton() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const stickerRef = useRef<HTMLImageElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const sticker = stickerRef.current;
        if (!sticker) return;

        // Pops in after the page has settled
        gsap.from(sticker, {
          scale: 0,
          rotation: -14,
          opacity: 0,
          duration: 0.9,
          delay: 1,
          ease: "back.out(1.8)",
        });

        // Floats gently all the time
        gsap.to(sticker, {
          y: -9,
          rotation: 2,
          duration: 2.2,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
          delay: 1.9,
        });

        // A quick wiggle every few seconds to catch the eye
        const wiggle = gsap.timeline({ repeat: -1, repeatDelay: 4.5, delay: 4 });
        wiggle.to(wrapRef.current, {
          keyframes: [
            { rotation: -5, duration: 0.09 },
            { rotation: 5, duration: 0.09 },
            { rotation: -4, duration: 0.09 },
            { rotation: 4, duration: 0.09 },
            { rotation: 0, duration: 0.12 },
          ],
          scale: 1.06,
          transformOrigin: "50% 50%",
          ease: "power1.inOut",
        });
        wiggle.to(wrapRef.current, { scale: 1, duration: 0.25 }, ">-0.1");

        // Hover and press feedback
        const link = wrapRef.current?.querySelector("a");
        if (!link) return;

        const grow = () =>
          gsap.to(wrapRef.current, {
            scale: 1.1,
            rotation: -3,
            duration: 0.3,
            ease: "back.out(2)",
            overwrite: "auto",
          });
        const rest = () =>
          gsap.to(wrapRef.current, {
            scale: 1,
            rotation: 0,
            duration: 0.35,
            ease: "power2.out",
            overwrite: "auto",
          });
        const press = () =>
          gsap.to(wrapRef.current, { scale: 0.95, duration: 0.12, overwrite: "auto" });

        link.addEventListener("pointerenter", grow);
        link.addEventListener("pointerleave", rest);
        link.addEventListener("focus", grow);
        link.addEventListener("blur", rest);
        link.addEventListener("pointerdown", press);
        link.addEventListener("pointerup", grow);

        return () => {
          link.removeEventListener("pointerenter", grow);
          link.removeEventListener("pointerleave", rest);
          link.removeEventListener("focus", grow);
          link.removeEventListener("blur", rest);
          link.removeEventListener("pointerdown", press);
          link.removeEventListener("pointerup", grow);
        };
      });

      return () => mm.revert();
    },
    { scope: wrapRef }
  );

  return (
    // Positioning only; the animation happens on the inner elements.
    <div
      ref={wrapRef}
      className="fixed right-3 z-30 w-[132px] sm:right-5 sm:top-1/2 sm:bottom-auto sm:w-[180px] sm:-translate-y-1/2 lg:right-8 lg:w-[230px] xl:w-[270px]"
      style={{ bottom: "calc(1rem + env(safe-area-inset-bottom, 0px))" }}
    >
      <Link
        to={BOOKING_PATH}
        aria-label="Book me for your time"
        className="block rounded-3xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#191919]"
      >
        <img
          ref={stickerRef}
          src={bookMeImg}
          alt="Book me for your time"
          draggable={false}
          className="block h-auto w-full select-none drop-shadow-[0_10px_16px_rgba(0,0,0,0.22)]"
        />
      </Link>
    </div>
  );
}