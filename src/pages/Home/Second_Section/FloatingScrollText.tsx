import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type FloatingScrollTextProps = {
  text: string;
  top: string;
  left?: string;
  right?: string;
  rotate?: number;
  size?: string;
  delay?: number;
};

const FloatingScrollText = ({
  text,
  top,
  left,
  right,
  rotate = 0,
  size = "text-xl",
  delay = 0,
}: FloatingScrollTextProps) => {
  const textRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      if (!textRef.current) return;

      gsap.fromTo(
        textRef.current,
        {
          y: 120,
          opacity: 0,
        },
        {
          y: -120,
          opacity: 1,
          ease: "none",
          delay,
          scrollTrigger: {
            trigger: textRef.current,
            start: "top 95%",
            end: "top 10%",
            scrub: true,
          },
        }
      );
    },
    { scope: textRef }
  );

  return (
    <div
      ref={textRef}
      className={`absolute z-10 ${size} pointer-events-none`}
      style={{
        top,
        left,
        right,
        rotate: `${rotate}deg`,
      }}
    >
      {text}
    </div>
  );
};

export default FloatingScrollText;