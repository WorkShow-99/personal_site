
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

type MenuButtonProps = {
  onclick: () => void;
  isOpen: boolean;
};

export default function MenuButton({
  onclick,
  isOpen,
}: MenuButtonProps) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const lineOneRef = useRef<HTMLSpanElement>(null);
  const lineTwoRef = useRef<HTMLSpanElement>(null);
  const lineThreeRef = useRef<HTMLSpanElement>(null);

  const { contextSafe } = useGSAP();

  const handleMouseEnter = contextSafe(() => {
    gsap.to(buttonRef.current, {
      scale: 1.05,
      duration: 0.25,
      ease: "power2.out",
    });

    gsap.to([lineOneRef.current, lineTwoRef.current, lineThreeRef.current], {
      width: "100%",
      duration: 0.3,
      ease: "power3.out",
    });
  });

  const handleMouseLeave = contextSafe(() => {
    gsap.to(buttonRef.current, {
      scale: 1,
      duration: 0.25,
      ease: "power2.out",
    });

    gsap.to([lineOneRef.current, lineTwoRef.current, lineThreeRef.current], {
      width: "75%",
      duration: 0.3,
      ease: "power3.out",
    });
  });

  useGSAP(() => {
    if (isOpen) {
      gsap.to(lineOneRef.current, {
        rotation: 45,
        y: 3.5,
        width: "100%",
        duration: 0.35,
        ease: "power3.inOut",
      });

      gsap.to(lineTwoRef.current, {
        rotation: -45,
        y: -3.5,
        width: "100%",
        duration: 0.35,
        ease: "power3.inOut",
      });
      gsap.to(lineThreeRef.current, {
        rotation: -45,
        y: -3.5,
        width: "100%",
        duration: 0.35,
        ease: "power3.inOut",
      });
    } else {
      gsap.to([lineOneRef.current, lineTwoRef.current, lineThreeRef.current], {
        rotation: 0,
        y: 0,
        width: "75%",
        duration: 0.35,
        ease: "power3.inOut",
      });
    }
  }, { dependencies: [isOpen] });

  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={onclick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      aria-label={isOpen ? "Close menu" : "Open menu"}
      aria-expanded={isOpen}
      className="menu-button"
    >
      <span className="menu-button-label">
        {isOpen ? "Close" : ""}
      </span>

      <span className="menu-icon">
        <span ref={lineOneRef} className="menu-line" />
        <span ref={lineTwoRef} className="menu-line" />
        <span ref={lineThreeRef} className="menu-line" />
        {/* <span ref={lineOneRef} className="menu-line  " > </span> */}


      </span>
    </button>
  );
}
