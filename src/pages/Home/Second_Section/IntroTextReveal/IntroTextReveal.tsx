import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";

type IntroTextRevealProps = {
  lines: string[];
};

const IntroTextReveal = ({ lines }: IntroTextRevealProps) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set(".intro-reveal-line", {
        opacity: 0.25,
        filter: "blur(5px)",
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="intro-text-reveal">
      {lines.map((line, index) => (
        <div className="intro-reveal-line" key={index}>
          {line}
        </div>
      ))}
    </div>
  );
};

export default IntroTextReveal;