import { useRef, type CSSProperties } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

// Put both pictures in src/assets (adjust the paths if needed).

import chatMeImg from "../../../public/images/chat.png";

gsap.registerPlugin(useGSAP);

/**
 * The two sticker buttons for the home page:
 *  - "Book me for your time": right side, from tablet width up
 *  - "Chat with me": bottom right, small screens only
 */
export default function HomeStickers() {
  return (
    <>
      {/* <StickerLink
        to="/book-my-time"
        src={bookMeImg}
        alt="Book me for your time"
        className="right-5 top-1/2 hidden w-[100px] -translate-y-1/2 md:block lg:right-8 lg:w-[130px] xl:w-[270px]"
      /> */}

      <StickerLink
        to="/book-my-time/chat"
        src={chatMeImg}
        alt="Chat with me"
        className="right-3 w-[100px] min-[420px]:w-[100px] md:hidden"
        style={{ bottom: "calc(1rem + env(safe-area-inset-bottom, 0px))" }}
        delay={0.3}
      />
    </>
  );
}

type StickerLinkProps = {
  to: string;
  src: string;
  alt: string;
  className: string;
  style?: CSSProperties;
  delay?: number;
};

function StickerLink({ to, src, alt, className, style, delay = 0 }: StickerLinkProps) {
  // The outer div only positions; the inner div and image are what animate.
  const animRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const box = animRef.current;
        const img = imgRef.current;
        const link = box?.querySelector("a");
        if (!box || !img || !link) return;

        // Pops in after the page has settled
        gsap.from(img, {
          scale: 0,
          rotation: -14,
          opacity: 0,
          duration: 0.9,
          delay: 1 + delay,
          ease: "back.out(1.8)",
        });

        // Floats gently all the time
        gsap.to(img, {
          y: -9,
          rotation: 2,
          duration: 2.2,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
          delay: 1.9 + delay,
        });

        // A quick wiggle every few seconds to catch the eye
        gsap
          .timeline({ repeat: -1, repeatDelay: 4.5, delay: 4 + delay })
          .to(box, {
            keyframes: [
              { rotation: -5, duration: 0.09 },
              { rotation: 5, duration: 0.09 },
              { rotation: -4, duration: 0.09 },
              { rotation: 4, duration: 0.09 },
              { rotation: 0, duration: 0.12 },
            ],
            ease: "power1.inOut",
          })
          .to(box, { scale: 1.06, duration: 0.2, ease: "power2.out" }, 0)
          .to(box, { scale: 1, duration: 0.25, ease: "power2.inOut" }, ">-0.05");

        // Hover / focus / press feedback
        const grow = () =>
          gsap.to(box, {
            scale: 1.1,
            rotation: -3,
            duration: 0.3,
            ease: "back.out(2)",
            overwrite: "auto",
          });
        const rest = () =>
          gsap.to(box, {
            scale: 1,
            rotation: 0,
            duration: 0.35,
            ease: "power2.out",
            overwrite: "auto",
          });
        const press = () =>
          gsap.to(box, { scale: 0.95, duration: 0.12, overwrite: "auto" });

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
    { scope: animRef }
  );

  return (
    <div className={`fixed z-30 ${className}`} style={style}>
      <div ref={animRef}>
        <Link
          to={to}
          aria-label={alt}
          className="block rounded-3xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#191919]"
        >
          <img
            ref={imgRef}
            src={src}
            alt={alt}
            draggable={false}
            className="block h-auto w-full select-none drop-shadow-[0_10px_16px_rgba(0,0,0,0.22)]"
          />
        </Link>
      </div>
    </div>
  );
}