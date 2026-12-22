
// import { useRef } from "react";
// import gsap from "gsap";
// import { useGSAP } from "@gsap/react";
// import "./CharacterCard.css";

// gsap.registerPlugin(useGSAP);

// export default function CharacterCard() {
//   const cardRef = useRef<HTMLDivElement>(null);
//   const imageRef = useRef<HTMLImageElement>(null);

//   useGSAP(() => {
//     const card = cardRef.current;
//     const image = imageRef.current;

//     if (!card || !image) return;

//     const rotateX = gsap.quickTo(card, "rotationX", {
//       duration: 0.45,
//       ease: "power3.out",
//     });

//     const rotateY = gsap.quickTo(card, "rotationY", {
//       duration: 0.45,
//       ease: "power3.out",
//     });

//     const moveX = gsap.quickTo(card, "x", {
//       duration: 0.45,
//       ease: "power3.out",
//     });

//     const moveY = gsap.quickTo(card, "y", {
//       duration: 0.45,
//       ease: "power3.out",
//     });

//     const handlePointerMove = (event: PointerEvent) => {
//       const rect = card.getBoundingClientRect();

//       const x = (event.clientX - rect.left) / rect.width;
//       const y = (event.clientY - rect.top) / rect.height;

//       // Tilt vertically and horizontally toward the pointer.
//       rotateX((0.5 - y) * 16);
//       rotateY((x - 0.5) * 20);

//       // Add subtle movement for depth.
//       moveX((x - 0.5) * 6);
//       moveY((y - 0.5) * 6);
//     };

//     const resetCard = () => {
//       rotateX(0);
//       rotateY(0);
//       moveX(0);
//       moveY(0);
//     };

//     card.addEventListener("pointermove", handlePointerMove);
//     card.addEventListener("pointerleave", resetCard);

//     return () => {
//       card.removeEventListener("pointermove", handlePointerMove);
//       card.removeEventListener("pointerleave", resetCard);
//     };
//   }, { scope: cardRef });

//   return (
//     <div className="character-card-scene">
//       <div ref={cardRef} className="character-card">
//         <div className="character-card-glow" />

//         <img
//           ref={imageRef}
//           className="character-card-image"
//           src="/images/pritam-character.png"
//           alt="Illustrated character of Pritam holding a laptop and stylus"
//           draggable={false}
//         />
//       </div>
//     </div>
//   );
// }



// import { useRef } from "react";
// import gsap from "gsap";
// import { useGSAP } from "@gsap/react";
// import "./CharacterCard.css";

// gsap.registerPlugin(useGSAP);

// export default function CharacterCard() {
//   const cardRef = useRef<HTMLDivElement>(null);

//   useGSAP(() => {
//     const card = cardRef.current;
//     if (!card) return;

//     const rotateX = gsap.quickTo(card, "rotationX", {
//       duration: 0.7,
//       ease: "power3.out",
//     });

//     const rotateY = gsap.quickTo(card, "rotationY", {
//       duration: 0.7,
//       ease: "power3.out",
//     });

//     const moveX = gsap.quickTo(card, "x", {
//       duration: 0.7,
//       ease: "power3.out",
//     });

//     const moveY = gsap.quickTo(card, "y", {
//       duration: 0.7,
//       ease: "power3.out",
//     });

//     const handlePointerMove = (event: PointerEvent) => {
//       // Track the pointer across the entire viewport.
//       const x = event.clientX / window.innerWidth;
//       const y = event.clientY / window.innerHeight;

//       // Match the headline's rotation.
//       rotateY((x - 0.5) * 24);
//       rotateX((0.5 - y) * 18);

//       // Match the headline's movement.
//       moveX((x - 0.5) * 8);
//       moveY((y - 0.5) * 5);
//     };

//     const resetCard = () => {
//       rotateX(0);
//       rotateY(0);
//       moveX(0);
//       moveY(0);
//     };

//     window.addEventListener("pointermove", handlePointerMove);
//     document.documentElement.addEventListener(
//       "pointerleave",
//       resetCard,
//     );

//     return () => {
//       window.removeEventListener("pointermove", handlePointerMove);
//       document.documentElement.removeEventListener(
//         "pointerleave",
//         resetCard,
//       );
//     };
//   }, { scope: cardRef });

//   return (
//     <div className="character-card-scene">
//       <div ref={cardRef} className="character-card">
//         <div className="character-card-glow" />

//         <img
//           className="character-card-image"
//           src="/images/pritam-character.png"
//           alt="Illustrated character of Pritam holding a laptop and stylus"
//           draggable={false}
//         />
//       </div>
//     </div>
//   );
// }




import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./CharacterCard.css";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function CharacterCard() {
  const cardRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const card = cardRef.current;
    const scrollElement = scrollRef.current;

    if (!card || !scrollElement) return;

    // Mouse-following animation stays on the card.
    const rotateX = gsap.quickTo(card, "rotationX", {
      duration: 0.7,
      ease: "power3.out",
    });

    const rotateY = gsap.quickTo(card, "rotationY", {
      duration: 0.7,
      ease: "power3.out",
    });

    const moveX = gsap.quickTo(card, "x", {
      duration: 0.7,
      ease: "power3.out",
    });

    const moveY = gsap.quickTo(card, "y", {
      duration: 0.7,
      ease: "power3.out",
    });

    const handlePointerMove = (event: PointerEvent) => {
      const x = event.clientX / window.innerWidth;
      const y = event.clientY / window.innerHeight;

      rotateY((x - 0.5) * 24);
      rotateX((0.5 - y) * 18);
      moveX((x - 0.5) * 8);
      moveY((y - 0.5) * 5);
    };

    const resetCard = () => {
      rotateX(0);
      rotateY(0);
      moveX(0);
      moveY(0);
    };

    window.addEventListener("pointermove", handlePointerMove);
    document.documentElement.addEventListener("pointerleave", resetCard);

    // Move the entire character wrapper downward while scrolling.
    gsap.to(scrollElement, {
      y: () => window.innerHeight * 0.6,
      ease: "none",
      scrollTrigger: {
        trigger: ".home-intro",
        start: "top top",
        end: "bottom top",
        scrub: 1,
      },
    });

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      document.documentElement.removeEventListener("pointerleave", resetCard);
    };
  }, { scope: scrollRef });

  return (
    <div ref={scrollRef} className="character-scroll-wrapper z-50">
      <div className="character-card-scene">
        <div ref={cardRef} className="character-card">
          <div className="character-card-glow" />

          <img
            className="character-card-image"
            src="/images/pritam-character.webp"
            alt="Illustrated character of Pritam holding a laptop and stylus"
            draggable={false}
            style={{ transform: "scaleX(-1)" }}
          />
        </div>
      </div>
    </div>
  );
}