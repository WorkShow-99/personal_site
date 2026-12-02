import type { JSX } from "react/jsx-runtime";


import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import {useRef} from "react";
import "./ChatWithMe.css";

import { useNavigate } from "react-router-dom";

gsap.registerPlugin(useGSAP);


import type { MouseEvent } from "react";


type ChatWithMeProps = {
  text: string;
  variant?: "chat" | "booking";
};

export default function ChatWithMe({
  text,
  variant = "chat",
}: ChatWithMeProps): JSX.Element {

    const navigate = useNavigate();

   const buttonRef = useRef<HTMLButtonElement>(null);

  const { contextSafe } = useGSAP();

  const handleMouseMove = contextSafe(
    (event: MouseEvent<HTMLButtonElement>) => {
      const button = buttonRef.current;
      if (!button) return;

      const rect = button.getBoundingClientRect();

      const x = event.clientX - rect.left - rect.width / 2;
      const y = event.clientY - rect.top - rect.height / 2;

      gsap.to(button, {
        x: x * 0.3,
        y: y * 0.3,
        duration: 0.3,
        ease: "power3.out",
        overwrite: "auto",
      });
    }
  );

  const handleMouseLeave = contextSafe(() => {
    if (!buttonRef.current) return;

    gsap.to(buttonRef.current, {
      x: 0,
      y: 0,
      duration: 0.6,
      ease: "elastic.out(1, 0.4)",
      overwrite: "auto",
    });
  });

  return (
    <button
      ref={buttonRef}
      type="button"
      className={`magnetic-button magnetic-button--${variant}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={() => {
        if (variant === "chat") {
          navigate("/chat-with-me");
        } else if (variant === "booking") {
          navigate("/book-my-time");
        }
      }}

    >
      {text}
    </button>
  );
}