// import { useLayoutEffect, useRef } from "react";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";
// import "./IntroSection.css";

// gsap.registerPlugin(ScrollTrigger);

// const IntroSection = () => {
//   const sectionRef = useRef<HTMLElement>(null);

//   useLayoutEffect(() => {
//     const ctx = gsap.context(() => {
//     //   const words = gsap.utils.toArray<HTMLElement>(".intro-word");

//     //   const tl = gsap.timeline({
//     //     scrollTrigger: {
//     //       trigger: sectionRef.current,
//     //       start: "top top",
//     //       end: "+=2500",
//     //       scrub: 1,
//     //       pin: true,
//     //     },
//     //   });

//     //   // --------------------------------
//     //   // PHASE 1
//     //   // Dot -> actual word
//     //   // --------------------------------

//     //   tl.to(words[0], {
//     //     width: "auto",
//     //     height: "auto",
//     //     borderRadius: 0,
//     //     duration: 1,
//     //     ease: "power2.inOut",
//     //   })
//     //     .to(
//     //       words[0].querySelector(".word-text"),
//     //       {
//     //         opacity: 1,
//     //         scale: 1,
//     //         duration: 1,
//     //         ease: "power3.out",
//     //       },
//     //       "<"
//     //     )

//     //     .to(words[1], {
//     //       width: "auto",
//     //       height: "auto",
//     //       borderRadius: 0,
//     //       duration: 1,
//     //       ease: "power2.inOut",
//     //     })
//     //     .to(
//     //       words[1].querySelector(".word-text"),
//     //       {
//     //         opacity: 1,
//     //         scale: 1,
//     //         duration: 1,
//     //         ease: "power3.out",
//     //       },
//     //       "<"
//     //     )

//     //     .to(words[2], {
//     //       width: "auto",
//     //       height: "auto",
//     //       borderRadius: 0,
//     //       duration: 1,
//     //       ease: "power2.inOut",
//     //     })
//     //     .to(
//     //       words[2].querySelector(".word-text"),
//     //       {
//     //         opacity: 1,
//     //         scale: 1,
//     //         duration: 1,
//     //         ease: "power3.out",
//     //       },
//     //       "<"
//     //     );
// const words = gsap.utils.toArray<HTMLElement>(".intro-word");

// const tl = gsap.timeline({
//   scrollTrigger: {
//     trigger: sectionRef.current,
//     start: "top top",
//     end: "+=2500",
//     scrub: 1,
//     pin: true,
//   },
// });

// // --------------------------------
// // PHASE 1
// // Dot -> word
// // --------------------------------

// words.forEach((word) => {
//   const dot = word.querySelector(".intro-dot");
//   const text = word.querySelector(".word-text");

//   tl.to(
//     dot,
//     {
//       scale: 0,
//       opacity: 0,
//       duration: 0.35,
//       ease: "power2.in",
//     },
//     "<"
//   );

//   tl.to(
//     word,
//     {
//       width: "auto",
//       height: "auto",
//       borderRadius: 0,
//       duration: 0.8,
//       ease: "power2.inOut",
//     },
//     "<0.15"
//   );

//   tl.to(
//     text,
//     {
//       opacity: 1,
//       scale: 1,
//       duration: 0.8,
//       ease: "power3.out",
//     },
//     "<"
//   );
// });
//       // --------------------------------
//       // PHASE 2
//       // Move words to the left
//       // --------------------------------

//     //   tl.to(
//     //     ".intro-content",
//     //     {
//     //       x: "-18vw",
//     //       duration: 1.5,
//     //       ease: "power3.inOut",
//     //     },
//     //     "+=0.5"
//     //   );

//     tl.to(
//   ".intro-content",
//   {
//     x: () => {
//       const width = window.innerWidth;

//       if (width <= 600) {
//         return 0;
//       }

//       return 0;
//     },
//     duration: 1.5,
//     ease: "power3.inOut",
//   },
//   "+=0.5"
// );

//       // --------------------------------
//       // PHASE 3
//       // Reveal right content
//       // --------------------------------

//       tl.to(
//         ".intro-right",
//         {
//           opacity: 1,
//           x: 0,
//           duration: 1.2,
//           ease: "power3.out",
//         },
//         "<0.3"
//       );
//     }, sectionRef);

//     return () => ctx.revert();
//   }, []);

//   return (
//     <section ref={sectionRef} className="intro-section">
//       <div className="intro-layout">
//         <div className="intro-content">
//           <div className="intro-word">
//             <span className="intro-dot" />
//             <span className="word-text">WHO</span>
//           </div>

//           <div className="intro-word">
//             <span className="intro-dot" />
//             <span className="word-text">IS</span>
//           </div>

//           <div className="intro-word">
//             <span className="intro-dot" />
//             <span className="word-text">PRITAM</span>
//           </div>
//         </div>

//         <div className="intro-right">
//           <div className="intro-placeholder">
//             <span>INTRODUCTION</span>

//             <h3>
//               A little bit
//               <br />
//               about me.
//             </h3>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default IntroSection;


















import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./IntroSection.css";



gsap.registerPlugin(ScrollTrigger);

const IntroSection = () => {


  const drawingSvgRef = useRef<SVGSVGElement>(null);
const mobileLineSvgRef = useRef<SVGSVGElement>(null);

  


  const sectionRef = useRef<HTMLElement>(null);




useLayoutEffect(() => {
  const ctx = gsap.context(() => {
    const words = gsap.utils.toArray<HTMLElement>(".intro-word");

    const drawingPath =
      drawingSvgRef.current?.querySelector<SVGPathElement>(
        ".scroll-drawing-path"
      );

    const isMobile =
      window.matchMedia("(max-width: 900px)").matches;

   const tl = gsap.timeline({
  scrollTrigger: {
    trigger: sectionRef.current,
    start: "top top",
    end: isMobile ? "+=1500" : "+=1800",
    scrub: 0.9,
    pin: true,
    anticipatePin: 1,
    invalidateOnRefresh: true,

  },
});

    // ------------------------------------------
    // PHASE 1: DOT TO WORD
    // ------------------------------------------

    words.forEach((word) => {
      const dot = word.querySelector(".intro-dot");
      const text = word.querySelector(".word-text");

      tl.to(dot, {
        scale: 0,
        opacity: 0,
        duration: 0.95,
        ease: "power2.in",
      });

      tl.to(
        word,
        {
          width: "auto",
          height: "auto",
          borderRadius: 0,
          duration: 1,
          ease: "power2.inOut",
        },
        "<0.1"
      );

      tl.to(
        text,
        {
          opacity: 1,
          scale: 1,
          duration: 1,
          ease: "power3.out",
        },
        "<"
      );
    });

    if (isMobile) {

  const mobileLinePath =
    mobileLineSvgRef.current?.querySelector<SVGPathElement>(
      ".mobile-intro-line-path"
    );

  if (mobileLinePath) {

    const length =
      mobileLinePath.getTotalLength();

    gsap.set(mobileLinePath, {
      strokeDasharray: length,
      strokeDashoffset: length,
    });

    tl.to(
      ".mobile-intro-line",
      {
        opacity: 1,
        x: () => -(window.innerWidth * 0.9),
        duration: 2,
        ease: "none",
      },
      ">-1"
    );

    tl.to(
      mobileLinePath,
      {
        strokeDashoffset: 0,
        duration: 2,
        ease: "none",
      },
      "<"
    );
    

  }
}
// adfdsafads
// asdfasdf,
    // ------------------------------------------
    // MOBILE ANIMATION
    // ------------------------------------------
if (!isMobile) {
  tl.to(
    ".intro-content",
    {
      x: () => -(window.innerWidth * 0.52),
      duration: 0.9,
      ease: "power3.inOut",
    }
  );

  tl.to(
    ".intro-photo",
    {
      opacity: 1,
      x: () => window.innerWidth * 0.95,
      duration: 0.9,
      ease: "power3.inOut",
    },
    "<"
  );

  tl.to(
    ".intro-right",
    {
      opacity: 1,
      x: 0,
      duration: 0.7,
      ease: "power3.out",
    },
    "<0.25"
  );

  tl.fromTo(
    ".intro-placeholder span, .intro-placeholder h3",
    {
      y: 100,
      opacity: 0,
    },
    {
      y: -50,
      opacity: 1,
      duration: 0.7,
      stagger: 0.12,
      ease: "power3.out",
    },
    "<0.15"
  );
}
    // if (isMobile) {
    //   tl.set(".intro-content", {
    //     x: 0,
    //     y: 0,
    //   });

    //   tl.to({}, {
    //     duration: 0.35,
    //   });

    //   tl.to(".intro-content", {
    //     opacity: 0,
    //     scale: 0.95,
    //     duration: 0.5,
    //     ease: "power2.inOut",
    //   });

    //   tl.fromTo(
    //     ".intro-right",
    //     {
    //       x: 0,
    //       opacity: 0,
    //     },
    //     {
    //       x: 0,
    //       opacity: 1,
    //       duration: 1,
    //       ease: "power3.out",
    //     },
    //     "+=0.15"
    //   );

    //   tl.fromTo(
    //     ".intro-placeholder span, .intro-placeholder h3",
    //     {
    //       y: 95,
    //       opacity: 0,
    //     },
    //     {
    //       y: 0,
    //       opacity: 1,
    //       duration: 0.8,
    //       stagger: 0.2,
    //       ease: "power3.out",
    //     },
    //     "<"
    //   );

     
        
    // } 
    else {
      // ----------------------------------------
      // DESKTOP ANIMATION
      // ----------------------------------------

      tl.to(".intro-content", {
        x: () => -(window.innerWidth * 0.85),
        duration: 0.8,
        ease: "none",
      });

      tl.to(
        ".intro-photo",
        {
          x: () => window.innerWidth * 0.95,
          duration: 3,
          ease: "power2.out",
        },
        "<"
      );

      tl.to(
        ".intro-right",
        {
          opacity: 1,
          x: 0,
          duration: 1.2,
          ease: "power3.out",
        },
        "<0.4"
      );

      tl.fromTo(
        ".intro-placeholder span, .intro-placeholder h3",
        {
          y: 305,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.2,
          ease: "power3.out",
        },
        "<0.4"
      );
    }

    // ------------------------------------------
    // SVG SCROLL DRAWING
    // ------------------------------------------

    if (drawingPath) {
      const pathLength = drawingPath.getTotalLength();

      gsap.set(drawingPath, {
        strokeDasharray: pathLength,
        strokeDashoffset: pathLength,
      });

      tl.to(
        drawingPath,
        {
          strokeDashoffset: 0,
          duration: tl.duration(),
          ease: "none",
        },
        0
      );
    }

  }, sectionRef);

  return () => ctx.revert();
}, []);


// useLayoutEffect(() => {



//   const drawingPath = drawingSvgRef.current?.querySelector("path");

// let drawingLength = 0;

// if (drawingPath) {
//   drawingLength = drawingPath.getTotalLength();

//   gsap.set(drawingPath, {
//     strokeDasharray: drawingLength,
//     strokeDashoffset: drawingLength,
//   });
// }


//   const ctx = gsap.context(() => {
//     const words =
//       gsap.utils.toArray<HTMLElement>(".intro-word");


// const drawingPath =
//   sectionRef.current?.querySelector<SVGPathElement>(
//     ".scroll-drawing-path"
//   );

// if (drawingPath) {
//   const pathLength = drawingPath.getTotalLength();

//   gsap.set(drawingPath, {
//     strokeDasharray: pathLength,
//     strokeDashoffset: pathLength,
//   });
// }


//     const isMobile =
//       window.matchMedia("(max-width: 900px)").matches;

//     const tl = gsap.timeline({
//       scrollTrigger: {
//         trigger: sectionRef.current,
//         // Start when the section's top reaches the viewport top; change to "top 80%"
//         // to start earlier. Increase/decrease the end distance to lengthen/shorten the scroll animation.
//         start: "top top",
//         end: isMobile ? "+=1000" : "+=1500",
//         scrub: 1,
//         pin: true,
//         anticipatePin: 1,
//         invalidateOnRefresh: true,
//       },
//     });

//     if (drawingPath) {
//   const length = drawingPath.getTotalLength();

//   gsap.set(drawingPath, {
//     strokeDasharray: length,
//     strokeDashoffset: length,
//   });

//   tl.to(
//     drawingPath,
//     {
//       strokeDashoffset: 0,
//       duration: tl.duration(),
//       ease: "none",
//     },
//     0
//   );
// }

//     const animateDrawing = () => {
//   if (!drawingPath) return;

//   const introDuration = tl.duration();

//   tl.to(
//     drawingPath,
//     {
//       strokeDashoffset: 0,
//       duration: introDuration,
//       ease: "none",
//     },
//     0
//   );
// };

//     const animateDrawingLine = () => {
//   if (!drawingPath) return;

//   const duration = tl.duration();

//   tl.to(
//     drawingPath,
//     {
//       strokeDashoffset: 0,
//       duration,
//       ease: "none",
//     },
//     0
//   );
// };
//     // ==========================================
//     // PHASE 1
//     // DOT → WORD
//     // ==========================================

//     words.forEach((word) => {
//       const dot = word.querySelector(".intro-dot");
//       const text = word.querySelector(".word-text");

//       tl.to(dot, {
//         scale: 0,
//         opacity: 0,
//         duration: 0.95,
//         ease: "power2.in",
//       });

//       tl.to(
//         word,
//         {
//           width: "auto",
//           height: "auto",
//           borderRadius: 0,
//           duration: 1,
//           ease: "power2.inOut",
//         },
//         "<0.1"
//       );

//       tl.to(
//         text,
//         {
//           opacity: 1,
//           scale: 1,
//           duration: 1,
//           ease: "power3.out",
//         },
//         "<"
//       );
//     });

//     // ==========================================
//     // MOBILE
//     // ==========================================

//     if (isMobile) {

//       // ----------------------------------------
//       // KEEP WHO / IS / PRITAM CENTERED
//       // ----------------------------------------

//       tl.set(".intro-content", {
//         x: 0,
//         y: 0,
//       });

//       // ----------------------------------------
//       // SMALL HOLD
//       // ----------------------------------------

//       tl.to({}, {
//         duration: 0.35,
//       });

//       // ----------------------------------------
//       // HIDE WHO / IS / PRITAM
//       // ----------------------------------------

//       tl.to(".intro-content", {
//         opacity: 0,
//         scale: 0.95,
//         duration: 0.5,
//         ease: "power2.inOut",
//       });

//       // ----------------------------------------
//       // INTRO STARTS FROM CENTER
//       // ----------------------------------------

//       tl.fromTo(
//         ".intro-right",
//         {
//           x: 0,
//           opacity: 0,
//         },
//         {
//           x: 0,
//           opacity: 1,
//           duration: 1,
//           ease: "power3.out",
//         },
//         "+=0.15"
//       );

//       tl.fromTo(
//         ".intro-placeholder span, .intro-placeholder h3",
//         { y: 95, opacity: 0 },
//         { y: 0, opacity: 1, duration: 0.8, stagger: 0.2, ease: "power3.out" },
//         "<"
//       );
//  animateDrawingLine();
//       return;
//     }

//     // ==========================================
//     // DESKTOP
//     // ==========================================

//     // Move WHO / IS / PRITAM toward left
//     tl.to(".intro-content", {
//       x: () => -(window.innerWidth * 0.45),
//       duration: 0.8,
//       ease: "none",
//     });

//     // Move image toward right
//     tl.to(
//       ".intro-photo",
//       {
//         x: () => window.innerWidth * 0.95,
//         duration: 3,
//         ease: "power2.out(1.7)",
//       },
//       "<"
//     );


     
//     // Reveal introduction
//     tl.to(
//       ".intro-right",
//       {
//         opacity: 1,
//         x: 0,
//         duration: 1.2,
//         ease: "power3.out",
//       },
//       "<0.4"
//     );
// animateDrawingLine();
//     // Reveal the introduction text in sync with scrolling.
//     tl.fromTo(
//       ".intro-placeholder span, .intro-placeholder h3",
//       { y: 305, opacity: 0 },
//       { y: 0, opacity: 1, duration: 0.8, stagger: 0.2, ease: "power3.out" },
//       "<0.4"
//     );
    

//   }, sectionRef);

//   return () => ctx.revert();
// }, []);
  return (
    <section ref={sectionRef} className="intro-section pt-20 mt-30 ">
    



<svg
  ref={mobileLineSvgRef}
  className="mobile-intro-line"
  viewBox="0 0 1323 141"
  fill="none"
  xmlns="http://www.w3.org/2000/svg"
>
  <path
    className="mobile-intro-line-path"
    d="M1320.5 4.56472C1317.42 4.89521 1289.53 2.9187 1236.14 2.50082C1222.7 2.39567 1212.14 12.3936 1199.97 23.4382C1182.45 39.3356 1181.47 70.2502 1156.37 88.1819C1134.25 103.979 1084.02 87.6649 1084.02 87.6649C1084.02 87.6649 1004.15 62.3539 965.243 38.415C930.611 17.1043 900.405 19.3465 854.915 18.7295C810.279 18.124 803.657 74.096 751.608 79.6066C722.05 82.736 703.781 79.7774 675.938 71.5135C618.484 54.4609 568.627 54.2481 544.751 57.3919C518.778 60.8118 496.584 95.663 477.562 109.718C471.039 114.537 459.358 115.811 446.968 116.705C437.416 117.394 430.35 115.398 424.916 112.327C412.849 105.507 395.827 71.0779 402.995 44.3141C404.778 37.6567 403.313 32.5872 409.936 27.6679C417.719 21.8876 427.068 21.4934 438.034 22.6634C455.296 24.5051 450.838 54.0227 445.796 73.7847C439.555 98.2455 428.543 114.059 399.924 128.639C357.783 150.108 338.946 130.109 266.675 128.255C237.203 127.499 214.867 126.831 181.881 125.972C136.763 124.796 85.3131 99.0211 56.2694 85.7882C43.9762 81.7893 30.9531 79.0613 19.3867 78.0301C13.643 77.6794 8.15466 77.6794 2.5 77.6794"
    stroke="#9A0D06"
    strokeWidth="5"
    strokeLinecap="round"
    strokeLinejoin="round"
  />
</svg>


      <div className="intro-content">
        <div className="intro-word">
          <span className="intro-dot" />
          <span className="word-text">WHO</span>
        </div>

        <div className="intro-word">
          <span className="intro-dot" />
          <span className="word-text">IS</span>
        </div>

        <div className="intro-word">
          <span className="intro-dot" />
          <span className="word-text">PRITAM </span>
        </div>
      </div>

{/* <ScrollDrawingLine /> */}

   <div className="intro-photo mt-10">
  <img
    src="/images/Thoughtful Sticker Portrait with Red Doodles.png"
    alt="Pritam thinking"
  />
</div>







    </section>
  );
};

export default IntroSection;