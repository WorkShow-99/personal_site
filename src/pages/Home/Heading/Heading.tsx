
import { useRef, useState, useEffect } from "react";
import "./Heading.css";
import gsap from "gsap";

import Icon from "./Icon/Icon";
import MagneticButton from "./../ChatWithMe/ChatWithMe";
import MenuOptions from "../MenuOptions/MenuOptions";
import MenuButton from "../MenuOptions/MenuLayer/LayerButton";





export default function Header({ layer_handler, menuOpen }: { layer_handler: () => void; menuOpen: boolean }) {



  const [isOpen, setIsOpen] = useState(false);

  const overlayRef = useRef<HTMLDivElement>(null);
  const menuItemsRef = useRef<HTMLAnchorElement[]>([]);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

useEffect(() => {
    const overlay = overlayRef.current;

    if (!overlay) return;

    gsap.set(overlay, {
      autoAlpha: 0,
      yPercent: -2,
      pointerEvents: "none",
    });

    return () => {
      timelineRef.current?.kill();
    };
  }, []);

  useEffect(() => {
    const overlay = overlayRef.current;
    if (!overlay) return;

    timelineRef.current?.kill();

    if (isOpen) {
      document.body.style.overflow = "hidden";

      const timeline = gsap.timeline();
      timelineRef.current = timeline;

      timeline
        .set(overlay, {
          pointerEvents: "auto",
        })
        .to(overlay, {
          autoAlpha: 1,
          yPercent: 0,
          duration: 0.45,
          ease: "power3.out",
        })
        .fromTo(
          menuItemsRef.current,
          {
            y: 30,
            autoAlpha: 0,
          },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.45,
            stagger: 0.07,
            ease: "power3.out",
          },
          "-=0.15",
        );
    } else {
      document.body.style.overflow = "";

      const timeline = gsap.timeline();
      timelineRef.current = timeline;

      timeline.to(overlay, {
        autoAlpha: 0,
        yPercent: -2,
        duration: 0.3,
        ease: "power2.inOut",
        onComplete: () => {
          gsap.set(overlay, { pointerEvents: "none" });
        },
      });
    }

    return () => {
      timelineRef.current?.kill();
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  
  return (
     <>
    <header className="header z-50 fixed  text-center top-0 left-0 w-full flex items-center justify-between   z-50">
      {/* Left: Logo / Icon */}
      <div className="header-left">
        {/* Add your Icon component here */}
        <Icon />

      </div>

      {/* Center: Navigation Menu */}
     {/* Desktop navigation */}
  {/* <nav className="desktop-nav" aria-label="Main navigation">
    {/* <a href="/#skills">Skills</a>
    <a href="/#projects">Projects</a>
    <a href="/#updates">Updates</a>
    <a href="/#about">About</a>
    <a href="/#contact">Contact</a>
     */}
  {/* </nav> */} 

  {/* Mobile menu button */}
  

      {/* Right: Chat Button */}
      {/* <div className="header-right">
                        <button
                    type="button"
                    className="menu-toggle bg-black"
                    onClick={() => setIsOpen((previous) => !previous)}
                    aria-expanded={isOpen}
                    aria-controls="main-navigation-overlay"
                    aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
                >
                    <span>{isOpen ? "Close" : "Menu"}</span>
                    {isOpen ? <X size={21} /> : <Menu size={21} />}
                </button>
        {/* Add your ChatButton component here */}
      {/* </div> */} 

<div className="header-center flex-initial grow align-middle self-center text-center flex items-center gap-12 justify-center">
<MenuOptions
  variant="desktop"
/>
</div>


<div className="header-actions flex items-center gap-4">
  <MagneticButton text="Let's Chat" variant="chat" />
  <MagneticButton text="Book My Time" variant="booking" />
</div>

      <MenuButton isOpen={menuOpen} onclick={layer_handler}/>

      
    </header>

   
     </>
  );
}
