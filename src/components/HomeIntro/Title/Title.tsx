
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import "./Title.css";

gsap.registerPlugin(useGSAP);

const headlines = [
  "PRITAM KUMAR",
  "GEN Z",
  "BOOK MY TIME",
  "DEVELOPER",
  "Go Out  With Me",
  "LET'S CONNECT",
];



export default function AnimatedHeadline({ sectionReff }: { sectionReff: React.RefObject<HTMLElement> }) {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);

   
  const [index, setIndex] = useState(0);

  // Rotate the whole phrase toward the pointer.
//   useGSAP(
//     () => {
//       const section = sectionRef.current;
//       const tilt = tiltRef.current;

//       if (!section || !tilt) return;

//       const rotateX = gsap.quickTo(tilt, "rotationX", {
//         duration: 0.65,
//         ease: "power3.out",
//       });

//       const rotateY = gsap.quickTo(tilt, "rotationY", {
//         duration: 0.65,
//         ease: "power3.out",
//       });

//       const moveX = gsap.quickTo(tilt, "x", {
//         duration: 0.65,
//         ease: "power3.out",
//       });

//       const moveY = gsap.quickTo(tilt, "y", {
//         duration: 0.65,
//         ease: "power3.out",
//       });

//       const handlePointerMove = (event: PointerEvent) => {
//         const rect = section.getBoundingClientRect();

//         const x = (event.clientX - rect.left) / rect.width;
//         const y = (event.clientY - rect.top) / rect.height;

//         // Left/right -> rotate around Y-axis.
//         rotateY((x - 0.5) * 24);

//         // Up/down -> 3D tilt around X-axis.
//         rotateX((0.5 - y) * 18);

//         // A little movement adds depth.
//         moveX((x - 0.5) * 8);
//         moveY((y - 0.5) * 5);
//       };

//       const resetTilt = () => {
//         rotateX(0);
//         rotateY(0);
//         moveX(0);
//         moveY(0);
//       };

//       section.addEventListener("pointermove", handlePointerMove);
//       section.addEventListener("pointerleave", resetTilt);

//       return () => {
//         section.removeEventListener("pointermove", handlePointerMove);
//         section.removeEventListener("pointerleave", resetTilt);
//       };
//     },
//     { scope: sectionRef },
//   );

useGSAP(() => {
  const tilt = tiltRef.current;
  if (!tilt) return;

  const rotateX = gsap.quickTo(tilt, "rotationX", {
    duration: 0.7,
    ease: "power3.out",
  });

  const rotateY = gsap.quickTo(tilt, "rotationY", {
    duration: 0.7,
    ease: "power3.out",
  });

  const moveX = gsap.quickTo(tilt, "x", {
    duration: 0.7,
    ease: "power3.out",
  });

  const moveY = gsap.quickTo(tilt, "y", {
    duration: 0.7,
    ease: "power3.out",
  });

  const handlePointerMove = (event: PointerEvent) => {
    // Normalize pointer position across the entire viewport.
    const x = event.clientX / window.innerWidth;
    const y = event.clientY / window.innerHeight;

    // Left/right movement rotates around the Y-axis.
    rotateY((x - 0.5) * 24);

    // Up/down movement tilts around the X-axis.
    rotateX((0.5 - y) * 18);

    // Subtle movement toward the pointer.
    moveX((x - 0.5) * 8);
    moveY((y - 0.5) * 5);
  };

  const handlePointerLeave = () => {
    rotateX(0);
    rotateY(0);
    moveX(0);
    moveY(0);
  };

  // Track pointer movement across the whole browser window.
  window.addEventListener("pointermove", handlePointerMove);
  document.documentElement.addEventListener(
    "pointerleave",
    handlePointerLeave,
  );

  return () => {
    window.removeEventListener("pointermove", handlePointerMove);
    document.documentElement.removeEventListener(
      "pointerleave",
      handlePointerLeave,
    );
  };
});

  // Animate letters whenever the phrase changes.
  useGSAP(
    () => {
      const heading = textRef.current;
      if (!heading) return;

      const letters = heading.querySelectorAll<HTMLElement>(".headline-letter");

     

      gsap.fromTo(
        letters,
        {
          opacity: 0,
          y: 10,
          rotateX: -5,
          scale: 1.5,
        },
       
        {
          opacity: 1,
          keyframes: [
            { y: -5, rotateX: 100 },
            { y: 0, rotateX: 0 },
          ], // Overshoots, then settles at 0
           scale:1,
          duration: 0.15,
          stagger: 0.095,
          ease: "back.out(1.5)",
          overwrite: true,
        },
      );

      letters.forEach((letter) => {
  letter.addEventListener("mouseenter", () => {
    gsap.to(letter, {
      scale: 1.3,          // Makes the hovered letter bigger
      y: -2,               // Optional: gives it a slight lift
      color: "#facc15",    // Optional: highlights it with a color (e.g., yellow)
    //   duration: 0.1,
      ease: "power2.out",
      overwrite: "auto",   // Prevents conflicts with any ongoing animations
    });
  });

  letter.addEventListener("mouseleave", () => {
    gsap.to(letter, {
      scale: 1,            // Returns to normal size
      y: 0,                // Returns to normal position
      color: "inherit",    // Resets color
      duration: 0.2,
      ease: "power2.out",
      overwrite: "auto",
    });
  });
});

      
    },
    { dependencies: [index], scope: sectionRef },
  );

  // Change the phrase every 3 seconds.
  useEffect(() => {
    const interval = window.setInterval(() => {
      setIndex((current) => (current + 1) % headlines.length);
    }, 3000);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="headline-stage flex w-full items-center justify-center overflow-hidden   mt-10 "
      aria-label="Interactive animated introduction"
    >
      <div ref={tiltRef} className="headline-tilt w-full">
        {/* <h1 ref={textRef} className="headline-poster" aria-label={headlines[index]}>
          {headlines[index].split("").map((char, index) => (
                <span
                key={`${char}-${index}`}
                className={`headline-letter ${char === " " ? "letter-space" : ""}`}
                aria-hidden="true"
                >
                {char === " " ? "\u00A0" : char}
                </span>
            ))}
            </h1> */}
            {/* <h1
  ref={textRef}
  className="headline-poster"
  aria-label={headlines[index]}
>
  {headlines[index].split("").map((char, charIndex, letters) => {
    const center = (letters.length - 1) / 2;
    const distance = center === 0 ? 0 : (charIndex - center) / center;
    const curve = Math.pow(distance, 2) * 22;

    return (
      <span
        key={`${char}-${charIndex}`}
        className={`headline-letter ${
          char === " " ? "letter-space" : ""
        }`}
        style={{
          transform: `translateY(${curve}px)`,
        }}
        aria-hidden="true"
      >
        {char === " " ? "\u00A0" : char}
      </span>
    );
  })}
</h1> */}

        <h1
        ref={textRef}
        className="headline-poster"
        aria-label={headlines[index]}
        >
        {headlines[index].split("").map((char, charIndex, letters) => {
            const center = (letters.length - 1) / 2;
            const distance =
            center === 0 ? 0 : (charIndex - center) / center;

              const progress = charIndex / Math.max(letters.length - 1, 1);

  // Slightly uneven, tilted letter positions
  const curve = Math.sin(progress * Math.PI) * 12;
  const rotation = -5 + progress * 7;


            return (
            <span
                key={`${char}-${charIndex}`}
                className={`headline-letter ${
                char === " " ? "letter-space" : ""
                }`}
                style={{
                 transform: `translateY(${curve}px) rotate(${rotation}deg)`,
                }}
                aria-hidden="true"
            >
                {char === " " ? "\u00A0" : char}
            </span>
            );
        })}
        </h1>
      </div>
    </section>
  );
}
