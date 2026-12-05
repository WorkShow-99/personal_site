



import "./SS.css";
import AnimatedText from "./AnimatedText";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import HerooText from "./HerooText";
import { useRef, useState, useLayoutEffect } from "react";
import HerooFooter from "./HerooFooterProps";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(useGSAP, ScrollTrigger);

const SS = () => {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const [hasReachedEnd, setHasReachedEnd] = useState(false);

 const leftTexts = [
  "Hey, I'm Pritam.",
  "I build things with code.",
  "I love turning ideas into reality.",
  "I'm always learning and experimenting.",
];

const rightTexts = [
  "I’m into technology, AI, and robotics.",
  "I love solving problems.",
  "I enjoy creating new things.",
  "Let's build something together.",
];


// const leftTexts = [
//   "Hey, I'm Pritam — a developer, builder, ",
//   "I work across full-stack development, AI, robotics, and technology, always experimenting and learning by building.",
// ];



useLayoutEffect(() => {
  let lastX = 0;
  let lastY = 0;

  const handleMouseMove = (event: MouseEvent) => {
    const { clientX, clientY } = event;

    const distance = Math.hypot(
      clientX - lastX,
      clientY - lastY
    );

    // Create dots much closer together
    if (distance < 6) {
      return;
    }

    lastX = clientX;
    lastY = clientY;

    const dot = document.createElement("div");

    dot.className = "mouse-dot";

    document.body.appendChild(dot);

    gsap.set(dot, {
      left: clientX,
      top: clientY,
      xPercent: -20,
      yPercent: -20,

      scale: gsap.utils.random(0.9, 1),

      rotation: gsap.utils.random(0, 2),
    });

    gsap.fromTo(
      dot,
      {
        scale: 0,
        opacity: 0,
      },
      {
        scale: 1,
        opacity: 1,
        duration: 0.1,
        ease: "none",
      }
    );

    gsap.to(dot, {
      opacity: 0,
      scale: 0.5,
      duration: 0.2,
      delay: 0.2,
      ease: "none",

      onComplete: () => {
        dot.remove();
      },
    });
  };

  window.addEventListener("mousemove", handleMouseMove);

  return () => {
    window.removeEventListener("mousemove", handleMouseMove);
  };
}, []);
// useLayoutEffect(() => {
//   let lastX = 0;
//   let lastY = 0;

//   const handleMouseMove = (event: MouseEvent) => {
//     const { clientX, clientY } = event;

//     const distance = Math.hypot(
//       clientX - lastX,
//       clientY - lastY
//     );

//     // Only create a dot after the mouse has moved enough
//     if (distance < 15) {
//       return;
//     }

//     lastX = clientX;
//     lastY = clientY;

//     const dot = document.createElement("div");

//     dot.className = "mouse-dot";

//     document.body.appendChild(dot);

//     gsap.set(dot, {
//       left: clientX,
//       top: clientY,

//       xPercent: -50,
//       yPercent: -50,

//       scale: gsap.utils.random(0.5, 1.2),

//       rotation: gsap.utils.random(0, 45),
//     });

//     // Tiny appearance
//     gsap.fromTo(
//       dot,
//       {
//         scale: 0,
//         opacity: 0,
//       },
//       {
//         scale: gsap.utils.random(0.7, 1.2),
//         opacity: 1,

//         duration: 0.15,

//         ease: "power2.out",
//       }
//     );

//     // Stay for a little while, then disappear
//     gsap.to(dot, {
//       opacity: 0,

//       scale: 0.4,

//       duration: 0.5,

//       delay: 0.7,

//       ease: "power2.in",

//       onComplete: () => {
//         dot.remove();
//       },
//     });
//   };

//   window.addEventListener("mousemove", handleMouseMove);

//   return () => {
//     window.removeEventListener("mousemove", handleMouseMove);
//   };
// }, []);
  useGSAP(
    () => {
      // --------------------------------------------------
      // STICKY MAIN TEXT
      // --------------------------------------------------

      // Fade the text in as it approaches the top of the viewport
      // gsap.from(".sticky-text", {
      //   opacity: 0,
      //   ease: "none",
      //   scrollTrigger: {
      //     trigger: ".main-div",
      //     start: "top 85%",
      //     end: "top 20%",
      //     scrub: true,
      //   },
      // });

      // // Keep the main text pinned
      // ScrollTrigger.create({
      //   trigger: ".main-div",
      //   pin: ".sticky-text",
      //   start: "top 15%",
      //   end: "bottom 17%",
      //   pinSpacing: false,

      //   onLeave: () => setHasReachedEnd(true),
      //   onEnterBack: () => setHasReachedEnd(false),

      //   // markers: true,
      // });


      


          gsap.from('.sticky-text', {
      opacity: 0,
      ease: 'none',
      scrollTrigger: {
        trigger: '.main-div',
        start: 'top 85%',
        end: 'top 15%',
        scrub: true,
      },
    });

    // 2. Text gets stuck near the top and stays pinned for the height of .main-div
    ScrollTrigger.create({
      trigger: '.main-div',
      pin: '.sticky-text',
      start: 'top 18%',     // Locks when .main-div's top reaches 15% from top of viewport
      end: 'bottom 17%',  // Stays pinned across the tall div until .main-div's bottom reaches 15%
      pinSpacing: false,  // Keeps layout flow clean inside a tall container
      onLeave: () => setHasReachedEnd(true),
      onEnterBack: () => setHasReachedEnd(false),
      // markers: true,   // Uncomment to inspect start/end points visually
    });

      // --------------------------------------------------
      // WELCOME MESSAGE
      // --------------------------------------------------

      gsap.from(".heroo-welcome-line-2", {
        opacity: 0,
        y: 30,

        scrollTrigger: {
          trigger: ".heroo-welcome",
          start: "top 5%",
          end: "top 35%",
          scrub: true,
        },
      });

      // --------------------------------------------------
      // CHARACTER
      // --------------------------------------------------

      gsap.from(".heroo-character", {
        y: 150,
        opacity: 0,
        scale: 1,

        scrollTrigger: {
          trigger: ".heroo-character",
          start: "top 80%",
          end: "top 45%",
          scrub: true,
        },
      });

      // Pin character after it reaches its position
      ScrollTrigger.create({
        trigger: ".heroo-character",
        pin: ".heroo-character",

        start:
          window.matchMedia("(max-width: 640px)").matches
            ? "top 35%"
            : "top 14%",

        endTrigger: ".main-div",
        end: "bottom 95%",
        pinSpacing: false,

        // markers: true,
      });

      // --------------------------------------------------
      // RIGHT TEXT 0
      // --------------------------------------------------

      gsap.fromTo(
        ".heroo-right0-text",
        {
          x: 0,
          y: 80,
        },
        {
          x: 150,
          y: 0,
          ease: "none",

          scrollTrigger: {
            trigger: ".heroo-right0-text",
            start: "top 50%",
            end: "top 15%",
            scrub: true,
          },
        }
      );

      // --------------------------------------------------
      // RIGHT TEXT 2
      // --------------------------------------------------

      gsap.fromTo(
        ".heroo-right2-text",
        {
          x: 0,
          y: 80,
        },
        {
          x: 150,
          y: 0,
          ease: "none",

          scrollTrigger: {
            trigger: ".heroo-right2-text",
            start: "top 50%",
            end: "top 15%",
            scrub: true,
          },
        }
      );

      // --------------------------------------------------
      // RIGHT TEXT 3
      // --------------------------------------------------

      gsap.fromTo(
        ".heroo-right3-text",
        {
          x: 0,
          y: 80,
        },
        {
          x: 150,
          y: 0,
          ease: "none",

          scrollTrigger: {
            trigger: ".heroo-right3-text",
            start: "top 50%",
            end: "top 15%",
            scrub: true,
          },
        }
      );

      // --------------------------------------------------
      // RIGHT TEXT 1
      // --------------------------------------------------

      gsap.fromTo(
        ".heroo-right1-text",
        {
          x: 0,
          y: 80,
        },
        {
          x: 150,
          y: 0,
          ease: "none",

          scrollTrigger: {
            trigger: ".heroo-right1-text",
            start: "top 50%",
            end: "top 15%",
            scrub: true,
          },
        }
      );

      // --------------------------------------------------
      // RIGHT TEXT 5
      // --------------------------------------------------

      gsap.fromTo(
        ".heroo-right5-text",
        {
          x: 0,
          y: 80,
        },
        {
          x: 150,
          y: 0,
          ease: "none",

          scrollTrigger: {
            trigger: ".heroo-right5-text",
            start: "top 50%",
            end: "top 15%",
            scrub: true,
          },
        }
      );

      // --------------------------------------------------
      // RIGHT TEXT 6
      // --------------------------------------------------

      gsap.fromTo(
        ".heroo-right6-text",
        {
          x: 0,
          y: 80,
        },
        {
          x: 150,
          y: 0,
          ease: "none",

          scrollTrigger: {
            trigger: ".heroo-right6-text",
            start: "top 50%",
            end: "top 15%",
            scrub: true,
          },
        }
      );

      // --------------------------------------------------
      // RIGHT TEXT 7
      // --------------------------------------------------

      gsap.fromTo(
        ".heroo-right7-text",
        {
          x: 0,
          y: 80,
        },
        {
          x: 150,
          y: 0,
          ease: "none",

          scrollTrigger: {
            trigger: ".heroo-right7-text",
            start: "top 50%",
            end: "top 15%",
            scrub: true,
          },
        }
      );

      // --------------------------------------------------
      // RIGHT TEXT 4
      // --------------------------------------------------

      gsap.fromTo(
        ".heroo-right4-text",
        {
          x: 0,
          y: 80,
        },
        {
          x: 150,
          y: 0,
          ease: "none",

          scrollTrigger: {
            trigger: ".heroo-right4-text",
            start: "top 50%",
            end: "top 15%",
            scrub: true,
          },
        }
      );

      // --------------------------------------------------
      // LEFT TEXT 0
      // --------------------------------------------------

      gsap.fromTo(
        ".heroo-left0-text",
        {
          x: 0,
          y: 80,
        },
        {
          x: -150,
          y: 0,
          ease: "none",

          scrollTrigger: {
            trigger: ".heroo-left0-text",
            start: "top 50%",
            end: "top 15%",
            scrub: true,
          },
        }
      );

      // --------------------------------------------------
      // LEFT TEXT 2
      // --------------------------------------------------

      gsap.fromTo(
        ".heroo-left2-text",
        {
          x: 0,
          y: 80,
        },
        {
          x: -150,
          y: 0,
          ease: "none",

          scrollTrigger: {
            trigger: ".heroo-left2-text",
            start: "top 50%",
            end: "top 15%",
            scrub: true,
          },
        }
      );

      // --------------------------------------------------
      // LEFT TEXT 1
      // --------------------------------------------------

      gsap.fromTo(
        ".heroo-left1-text",
        {
          x: 0,
          y: 80,
        },
        {
          x: -150,
          y: 0,
          ease: "none",

          scrollTrigger: {
            trigger: ".heroo-left1-text",
            start: "top 50%",
            end: "top 15%",
            scrub: true,
          },
        }
      );

      // --------------------------------------------------
      // LEFT TEXT 3
      // --------------------------------------------------

      gsap.fromTo(
        ".heroo-left3-text",
        {
          x: 0,
          y: 80,
        },
        {
          x: -150,
          y: 0,
          ease: "none",

          scrollTrigger: {
            trigger: ".heroo-left3-text",
            start: "top 50%",
            end: "top 15%",
            scrub: true,
          },
        }
      );

      // --------------------------------------------------
      // LEFT TEXT 4
      // --------------------------------------------------

      gsap.fromTo(
        ".heroo-left4-text",
        {
          x: 0,
          y: 80,
        },
        {
          x: -150,
          y: 0,
          ease: "none",

          scrollTrigger: {
            trigger: ".heroo-left4-text",
            start: "top 50%",
            end: "top 15%",
            scrub: true,
          },
        }
      );

      // --------------------------------------------------
      // LEFT TEXT 5
      // --------------------------------------------------

      gsap.fromTo(
        ".heroo-left5-text",
        {
          x: 0,
          y: 80,
        },
        {
          x: -150,
          y: 0,
          ease: "none",

          scrollTrigger: {
            trigger: ".heroo-left5-text",
            start: "top 50%",
            end: "top 15%",
            scrub: true,
          },
        }
      );

      // --------------------------------------------------
      // LEFT TEXT 6
      // --------------------------------------------------

      gsap.fromTo(
        ".heroo-left6-text",
        {
          x: 0,
          y: 80,
        },
        {
          x: -150,
          y: 0,
          ease: "none",

          scrollTrigger: {
            trigger: ".heroo-left6-text",
            start: "top 50%",
            end: "top 15%",
            scrub: true,
          },
        }
      );

      // --------------------------------------------------
      // LEFT TEXT 7
      // --------------------------------------------------

      gsap.fromTo(
        ".heroo-left7-text",
        {
          x: 0,
          y: 80,
        },
        {
          x: -150,
          y: 0,
          ease: "none",

          scrollTrigger: {
            trigger: ".heroo-left7-text",
            start: "top 50%",
            end: "top 15%",
            scrub: true,
          },
        }
      );

      // --------------------------------------------------
      // LEFT TEXT 8
      // --------------------------------------------------

      gsap.fromTo(
        ".heroo-left8-text",
        {
          x: 0,
          y: 80,
        },
        {
          x: -150,
          y: 0,
          ease: "none",

          scrollTrigger: {
            trigger: ".heroo-left8-text",
            start: "top 50%",
            end: "top 15%",
            scrub: true,
          },
        }
      );

      // --------------------------------------------------
      // RIGHT GENERIC TEXT
      // --------------------------------------------------

      gsap.fromTo(
        ".heroo-right-text",
        {
          x: 0,
          y: 80,
        },
        {
          x: 150,
          y: 0,
          ease: "none",

          scrollTrigger: {
            trigger: ".heroo-right-text",
            start: "top 50%",
            end: "top 15%",
            scrub: true,
          },
        }
      );

      gsap.fromTo(
  ".floating-a",
  {
    x: -200,
    y: -350,
    opacity: 0.5,

  },
  {
    x: 100,
    y: 500,
    opacity: 1,
    ease: "none",

    scrollTrigger: {
      trigger: ".floating-a",
      start: "top 90%",
      end: "top 10%",
      scrub: true,
      markers: false, // Set to true to see the start and end markers for debugging
    },
    

  }
  
);
ScrollTrigger.create({
        trigger: ".floating-a",




        
        endTrigger: ".main-div",
         start: "top 90%",
         end: "top 10%",
        pinSpacing: false,


      });

      gsap.utils.toArray<HTMLElement>(".floating-text").forEach((element) => {
  gsap.fromTo(
    element,
    {
      y: 120,
    },
    {
      y: -350,
      ease: "none",

      scrollTrigger: {
        trigger: element,
        start: "top 95%",
        end: "top 10%",
        scrub: true,
      },
    }
  );
});
    },

    

    
    { scope: wrapperRef }
  );

  return (
    <div
      ref={wrapperRef}
      className="
        w-full
        max-w-full
        overflow-x-clip
        align-center
        justify-center
      "
    >


      {/* TOP SPACER */}
      <div className="h-[50vh] w-full flex items-center justify-center text-white">
        {/* <p>Keep scrolling down...</p> */}
      </div>

      {/* TALL MAIN CONTAINER */}
      <div
        className="
          main-div
          relative
          w-full
          max-w-full
          min-h-[360vh]
          overflow-x-clip
          items-center
          justify-center
        "


      >

        
        {/* STICKY TEXT */}
        <AnimatedText
          text={hasReachedEnd ? "Let's Connect" : "Pritam"}
        />

        {/* ================================================== */}
        {/* WELCOME MESSAGE */}
        {/* ================================================== */}

        {/* 
        <div
          className="
            heroo-welcome
            absolute
            top-[40vh]
            left-0
            w-full
            flex
            flex-col
            items-center
            justify-center
            text-center
            pointer-events-none
          "
        >
          <p className="heroo-welcome-line heroo-welcome-line-1">
            So Glad
          </p>

          <p className="heroo-welcome-line heroo-welcome-line-2">
            You're Here
          </p>
        </div>
        */}

        {/* ================================================== */}
        {/* IMAGE */}
        {/* ================================================== */}

{/*           
  <AnimatedText
            text={hasReachedEnd ? "Let's Connect" : "Pritam"}
          /> */}



<div
  className="floating-letter"
  style={{
    top: "12vh",
    left: "8%",
    color: "#ffeb32",
    transform: "rotate(-18deg)",
    fontSize: "clamp(3rem, 6vw, 8rem)",
  }}
>
   <img
    src="/images/minus.png"
    alt=""
    className="floating-image"
  />
</div>

<div
  className="floating-letter"
  style={{
    top: "20vh",
    right: "12%",
    color: "#ff6b6b",
    transform: "rotate(14deg)",
    fontSize: "clamp(2rem, 4vw, 6rem)",
  }}
>
  <img
    src="/images/robot.png"
    alt=""
    className="floating-image"
  />
</div>



<div
  className="floating-letter"
  style={{
    top: "30vh",
    left: "27%",
    color: "#6ee7b7",
    transform: "rotate(8deg)",
    fontSize: "clamp(4rem, 7vw, 9rem)",
  }}
>
   <img
    src="/images/python.png"
    alt=""
    className="floating-image"
  />
</div>

<div
  className="floating-letter"
  style={{
    top: "38vh",
    right: "30%",
    color: "#60a5fa",
    transform: "rotate(-25deg)",
    fontSize: "clamp(2.5rem, 5vw, 7rem)",
  }}
>
   <img
    src="/images/cpu.png"
    alt=""
    className="floating-image"
  />
</div>

<div
  className="floating-letter"
  style={{
    top: "47vh",
    left: "10%",
    color: "#f9a8d4",
    transform: "rotate(21deg)",
    fontSize: "clamp(2rem, 4vw, 6rem)",
  }}
>
   <img
    src="/images/programing.png"
    alt=""
    className="floating-image"
  />
</div>

<div
  className="floating-letter"
  style={{
    top: "55vh",
    right: "8%",
    color: "#c4b5fd",
    transform: "rotate(-12deg)",
    fontSize: "clamp(4rem, 8vw, 10rem)",
  }}
>
  <img
    src="/images/database.png"
    alt=""
    className="floating-image"
  />
</div>

<div
  className="floating-letter"
  style={{
    top: "63vh",
    left: "36%",
    color: "#fb923c",
    transform: "rotate(17deg)",
    fontSize: "clamp(2.5rem, 5vw, 7rem)",
  }}
>
  <img
    src="/images/chat.png"
    alt=""
    className="floating-image"
  />
</div>


{/* 
<div
  className="floating-letter"
  style={{
    top: "78vh",
    left: "18%",
    color: "#f472b6",
    transform: "rotate(11deg)",
    fontSize: "clamp(2rem, 4vw, 6rem)",
  }}
>
  I
</div> */}
{/* 
<div
  className="floating-letter"
  style={{
    top: "84vh",
    right: "42%",
    color: "#fde047",
    transform: "rotate(-16deg)",
    fontSize: "clamp(3rem, 5vw, 7rem)",
  }}
>
  J
</div> */}



{/* Floating typography */}
<div
  className="floating-text"
  style={{
    top: "8vh",
    left: "6%",
    transform: "rotate(-12deg)",
    color: "#ffeb32",
    fontSize: "clamp(2rem, 4vw, 5rem)",
  }}
>
  CREATE
</div>

<div
  className="floating-text"
  style={{
    top: "15vh",
    right: "8%",
    transform: "rotate(15deg)",
    color: "#ff6b6b",
    fontSize: "clamp(1.5rem, 3vw, 4rem)",
  }}
>
  BUILD
</div>

<div
  className="floating-text"
  style={{
    top: "22vh",
    left: "28%",
    transform: "rotate(7deg)",
    color: "#60a5fa",
    fontSize: "clamp(2rem, 5vw, 6rem)",
  }}
>
  CODE
</div>

<div
  className="floating-text"
  style={{
    top: "29vh",
    right: "25%",
    transform: "rotate(-18deg)",
    color: "#34d399",
    fontSize: "clamp(1.5rem, 3vw, 4rem)",
  }}
>
  IDEAS
</div>

<div
  className="floating-text"
  style={{
    top: "35vh",
    left: "10%",
    transform: "rotate(18deg)",
    color: "#f472b6",
    fontSize: "clamp(2rem, 4vw, 5rem)",
  }}
>
  CREATE
</div>

<div
  className="floating-text"
  style={{
    top: "42vh",
    right: "7%",
    transform: "rotate(-9deg)",
    color: "#c4b5fd",
    fontSize: "clamp(2rem, 4vw, 5rem)",
  }}
>
  EXPLORE
</div>

<div
  className="floating-text"
  style={{
    top: "48vh",
    left: "32%",
    transform: "rotate(13deg)",
    color: "#fb923c",
    fontSize: "clamp(1.5rem, 3vw, 4rem)",
  }}
>
  THINK
</div>

<div
  className="floating-text"
  style={{
    top: "54vh",
    right: "30%",
    transform: "rotate(-16deg)",
    color: "#fde047",
    fontSize: "clamp(2rem, 5vw, 6rem)",
  }}
>
  BUILD
</div>

<div
  className="floating-text"
  style={{
    top: "61vh",
    left: "7%",
    transform: "rotate(10deg)",
    color: "#22d3ee",
    fontSize: "clamp(1.5rem, 3vw, 4rem)",
  }}
>
  DREAM
</div>

<div
  className="floating-text"
  style={{
    top: "67vh",
    right: "12%",
    transform: "rotate(-14deg)",
    color: "#f9a8d4",
    fontSize: "clamp(2rem, 4vw, 5rem)",
  }}
>
  MAKE
</div>

<div
  className="floating-text"
  style={{
    top: "73vh",
    left: "25%",
    transform: "rotate(8deg)",
    color: "#a7f3d0",
    fontSize: "clamp(1.5rem, 3vw, 4rem)",
  }}
>
  SOLVE
</div>

<div
  className="floating-text"
  style={{
    top: "79vh",
    right: "35%",
    transform: "rotate(-20deg)",
    color: "#facc15",
    fontSize: "clamp(2rem, 4vw, 5rem)",
  }}
>
  LEARN
</div>

<div
  className="floating-text"
  style={{
    top: "84vh",
    left: "12%",
    transform: "rotate(-7deg)",
    color: "#818cf8",
    fontSize: "clamp(1.5rem, 3vw, 4rem)",
  }}
>
  EXPERIMENT
</div>


          



        <div
          className="
            heroo-character
            absolute
            top-[90vh]
            left-0
            w-full
            max-w-full
            flex
            justify-center
            z-0
            sm:z-40
          "
        >
          <img
            src="/images/chinup.png"
            alt="Pritam"
            className="
              max-h-[60vh]
              w-auto
              max-w-full
              object-contain
              sm:max-h-[70vh]
              md:max-h-[80vh]
              lg:max-h-[85vh]
            "
          />
        </div>

        {/* ================================================== */}
        {/* FIRST LEFT TEXT SET */}
        {/* ================================================== */}


<HerooText
  side="left"
  texts={leftTexts}
  indexOffset={0}
  topStart={150}
/>

       
<HerooText
  side="right"
  texts={rightTexts}
  indexOffset={0}
  topStart={240}
/>

        {/* ================================================== */}
        {/* FIRST RIGHT TEXT SET */}
        {/* ================================================== */}

        
        

        {/* ================================================== */}
        {/* SECOND LEFT TEXT SET */}
        {/* ================================================== */}

        {/* {leftTexts.map((text, index) => (
          <div
            key={`left-${index + 4}`}
            className={`

              heroo-left${index + 4}-text
              absolute
              text-left
              text-blue-500
              left-[25%]
              z-20
              max-w-[50vw]
            `}
            style={{
              top: `${300 + index * 10}vh`,
            }}
          >
            <p>{text}</p>
          </div>
        ))} */}

        {/* ================================================== */}
        {/* SECOND RIGHT TEXT SET */}
        {/* ================================================== */}

        {/* {rightTexts.map((text, index) => (
          <div
            key={`right-${index + 4}`}
            className={`
              heroo-right${index + 4}-text
              absolute
              text-right
              text-blue-500
              right-[25%]
              z-20
              max-w-[50vw]
            `}
            style={{
              top: `${360 + index * 10}vh`,
            }}
          >
            <p>{text}</p>
          </div>
        ))} */}
      </div>
     
      <div
        className="
          w-full
          h-[85vh]
          flex
          items-center
          justify-center
          bg-slate-900
          text-white
        "
      >


 <HerooFooter
    bookingHref="#booking"
    github="YOUR_GITHUB_URL"
    linkedin="YOUR_LINKEDIN_URL"
    instagram="YOUR_INSTAGRAM_URL"
    email="YOUR_EMAIL"
  />

      </div>
    </div>
  );
};

export default SS;