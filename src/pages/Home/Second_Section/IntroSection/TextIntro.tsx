
import { useEffect, useRef } from "react";

import "./TTextIntro.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const TextIntro = () => {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const lines = [
    { text: "Lorem ipsum dolor sit amet," },
    { text: "consectetur adipiscing elit." },
    { text: "Sed non risus." },
    { text: "Suspendisse lectus tortor, dignissim vel," },
    { text: "luctus pulvinar, hendrerit id, lorem." },
  ];

  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    const context = gsap.context(() => {
      gsap.timeline({
        scrollTrigger: {
          trigger: wrapper,
          start: "center center",
          scrub: true,
          pin: wrapper,
        },
      }).to(".char", {
        opacity: 1,
        stagger: 0.08,
      });
    }, wrapper);

    return () => context.revert();
  }, []);

  return (
    <div ref={wrapperRef} className="textRevealWrapper">
      <div className="text">
        {lines.map((line, lineKey) => (
          <div className="line" key={lineKey}>
            {line.text.split("").map((char, charKey) => (
              <span className="char" key={`${lineKey}-${charKey}`}>
                {char}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default TextIntro;