
import { useRef } from "react";



import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import "./HomeIntro.css";
import { useNavigate } from "react-router-dom";

import AnimatedHeadline from "./Title/Title";
import CharacterCard from "./CharacterCard/CharacterCard";






gsap.registerPlugin(useGSAP);

export default function HomeIntro() {

  const sectionRef = useRef<HTMLElement>(null);
    const navigate = useNavigate();


  
  const handleChatClick = ()=>{
    navigate("/chat-with-me");

  }
  const handleBookClick = ()=>{
    navigate("/book-my-time");

  }
  // const handleBookClick = ()=>{
  //   navigate("/book-my-time");

  // }

  useGSAP(
    () => {
      const intro = gsap.timeline({
        defaults: { ease: "power3.out" },
      });

      intro
        .from(".intro-eyebrow", {
          y: 18,
          autoAlpha: 0,
          duration: 0.6,
        })
        .from(
          ".intro-title-line",
          {
            yPercent: 110,
            autoAlpha: 0,
            duration: 0.9,
            stagger: 0.12,
          },
          "-=0.2",
        )
        .from(
          ".intro-description",
          {
            y: 20,
            autoAlpha: 0,
            duration: 0.6,
          },
          "-=0.35",
        )
        .from(
          ".character-art",
          {
            y: 80,
            autoAlpha: 0,
            scale: 0.94,
            duration: 1.1,
            ease: "power3.out",
          },
          "-=0.35",
        )
        .from(
          ".floating-panel",
          {
            y: 25,
            autoAlpha: 0,
            stagger: 0.15,
            duration: 0.7,
          },
          "-=0.6",
        );

      gsap.to(".character-art", {
        y: -10,
        duration: 2.4,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
        delay: 1.2,
      });
    },
    { scope: sectionRef },
  );

  return (
    <section
          ref={sectionRef}
          className="home-intro relative "
          id="home" 

        >
           <div className="headline-wrapper relative z-20">

              <AnimatedHeadline  />

            </div>
            <div className="character-wrapper absolute inset-x-0 top-[210px] z-50 flex w-full justify-center md:top-[210px]">
              <CharacterCard />
            </div>

            
{/* 
              <div className="skills-floating z-50">
    <SkillsCard />
  </div> */}



 <div className="wave-container absolute bottom-0 left-0 w-full overflow-hidden z-2 bg-transparent  ">

  <svg className="  block h-[90px] w-full md:h-[130px]" viewBox="0 0 1440 160" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  {/* Background Offset Wave */}
  <path  className="bg-transparent" d="  M0 100 C360 180 720 20 1080 100 C1200 130 1320 130 1440 100 L1440 160 L0 160 Z" fill="#f6f9ed" opacity="0.4" />
  {/* Foreground Wave */}
  <path  className="bg-transparent" d="M0 80 C360 160 720 0 1080 80 C1200 110 1320 110 1440 80 L1440 160 L0 160 Z" fill="#f6f9ed" />
</svg>
 </div>

  <div className="explore-sticker  rotate-45">
    <img
      src="/images/Explore.png"
      alt="Explore, create, learn, repeat"
      draggable={true}
    />
  </div>

  {/* <div className="explore-sticker">
    <img
      src="/images/chat.png"
      alt="Explore, create, learn, Chat , with ,me "
      draggable={false}
    />
  </div>

  <div className="explore-sticker">
    <img
      src="/images/Book.png"
      alt="Explore, create, learn, Book "
      draggable={false}
    />
  </div> */}







  {/* Chat sticker — upper right */}
<div onClick={handleChatClick} className="  absolute right-[63%] z-50 top-[72%] w-28 sm:right-[69%] sm:top-[75%] sm:w-36 md:right-[67%] md:top-[70%] md:w-48 lg:right-[62%] -rotate-12 lg:top-[72%] lg:w-56">
  <img
    src="/images/chat.png"
    alt="Chat with me"
    draggable={false}
    className="h-auto w-full object-contain"
  />
</div>

{/* Book sticker — left side */}
<div onClick={handleBookClick} className="   absolute left-[75%] top-[58%] z-50 w-28 sm:left-[75%] sm:top-[35%] sm:-rotate-12 sm:w-36 md:left-[70%] md:top-[42%] md:-rotate-12 md:w-48 lg:left-[68%] lg:top-[50%] lg:w-56">
  <img
    src="/images/Book.png"
    alt="Book me for your time"
    draggable={false}
    className="h-auto w-full object-contain"
  />
</div>
           


    </section>
      );
    }
