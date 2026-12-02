import React, { useEffect, useRef, useState } from "react";

interface ComicShakeTextProps {
  children: React.ReactNode;
  as?: "h1" | "h2" | "h3" | "h4" | "p" | "span" | "div";
  className?: string;
  /** Max shake offset in pixels */
  intensityPx?: number;
  /** Max tilt angle in degrees */
  tiltDeg?: number;
  /** How long each shake burst lasts in milliseconds */
  burstDurationMs?: number;
  /** Trigger on hover ("hover"), continuously ("always"), or via external `triggerKey` ("pulse") */
  mode?: "hover" | "always" | "pulse";
  /** Increment this number when `mode="pulse"` to fire a shake on demand */
  triggerKey?: number;
}

export const WaterWaveText: React.FC<ComicShakeTextProps> = ({
  children,
  as: Component = "h1",
  className = "",
  intensityPx = 6,
  tiltDeg = 2.5,
  burstDurationMs = 360,
  mode = "hover",
  triggerKey = 0,
}) => {
  const [isShaking, setIsShaking] = useState<boolean>(mode === "always");
  const timeoutRef = useRef<number | null>(null);

  const fireBurst = () => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);
    }

    setIsShaking(true);
    timeoutRef.current = window.setTimeout(() => {
      setIsShaking(false);
    }, burstDurationMs);
  };

  useEffect(() => {
    if (mode === "always") {
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      setIsShaking(!prefersReducedMotion);
      return;
    }
    setIsShaking(false);
  }, [mode]);

  useEffect(() => {
    if (mode === "pulse" && triggerKey > 0) {
      fireBurst();
    }
  }, [triggerKey, mode]);

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const cssVars = {
    "--comic-shake-px": `${intensityPx}px`,
    "--comic-tilt-deg": `${tiltDeg}deg`,
    "--comic-burst-ms": `${burstDurationMs}ms`,
  } as React.CSSProperties;

  return (
    <>
      <style>{`
        @keyframes comicImpactShake {
          0%   { transform: translate3d(0, 0, 0) rotate(0deg); }
          15%  { transform: translate3d(calc(var(--comic-shake-px) * -1), calc(var(--comic-shake-px) * -0.6), 0) rotate(calc(var(--comic-tilt-deg) * -1)); }
          30%  { transform: translate3d(var(--comic-shake-px), calc(var(--comic-shake-px) * 0.5), 0) rotate(var(--comic-tilt-deg)); }
          45%  { transform: translate3d(calc(var(--comic-shake-px) * -0.85), calc(var(--comic-shake-px) * 0.7), 0) rotate(calc(var(--comic-tilt-deg) * -0.7)); }
          60%  { transform: translate3d(calc(var(--comic-shake-px) * 0.9), calc(var(--comic-shake-px) * -0.65), 0) rotate(calc(var(--comic-tilt-deg) * 0.8)); }
          75%  { transform: translate3d(calc(var(--comic-shake-px) * -0.5), calc(var(--comic-shake-px) * 0.35), 0) rotate(calc(var(--comic-tilt-deg) * -0.4)); }
          90%  { transform: translate3d(calc(var(--comic-shake-px) * 0.35), calc(var(--comic-shake-px) * -0.2), 0) rotate(calc(var(--comic-tilt-deg) * 0.25)); }
          100% { transform: translate3d(0, 0, 0) rotate(0deg); }
        }

        .comic-shake-active {
          display: inline-block;
          will-change: transform;
          /* steps(2, end) or linear makes it feel punchy and mechanical rather than floaty */
          animation: comicImpactShake var(--comic-burst-ms, 360ms) linear ${
            mode === "always" ? "infinite" : "1"
          };
        }

        @media (prefers-reduced-motion: reduce) {
          .comic-shake-active {
            animation: none;
          }
        }
      `}</style>

      <Component
        className={`${className} ${isShaking ? "comic-shake-active" : ""}`.trim()}
        style={cssVars}
        onMouseEnter={() => {
          if (mode === "hover") fireBurst();
        }}
      >
        {children}
      </Component>
    </>
  );
};