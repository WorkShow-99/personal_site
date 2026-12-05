// import { useRef, useLayoutEffect } from "react";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";
// import "./RouteBridgeProps.css";

// gsap.registerPlugin(ScrollTrigger);

// export interface RouteBridgeProps {
//   eyebrow?: string;
//   title?: string;
//   description?: string;
//   exploreLabel?: string;
//   connectLabel?: string;
//   connectHref?: string;
//   onStartExplore: () => void;
//   onConnectClick?: () => void;
// }

// function RouteBridge(_props: RouteBridgeProps) {
//   const sectionRef = useRef<HTMLElement>(null);

//   useLayoutEffect(() => {
//     const section = sectionRef.current;
//     if (!section) return;

//     const ctx = gsap.context(() => {
//       const story = section.querySelector<HTMLElement>(".book-time-story");
//       const leftInner = section.querySelector<HTMLElement>(".book-time-left-inner");
//       const right = section.querySelector<HTMLElement>(".book-time-right");
//       const storyBlocks = gsap.utils.toArray<HTMLElement>(".story-block", section);

//       if (!story || !leftInner || !right) return;

//       // Pin the inner block vertically centered throughout the story
//       ScrollTrigger.create({
//         trigger: story,
//         start: "center center",
//         end: "bottom center",
//         pin: leftInner,
//         pinSpacing: false,
//         invalidateOnRefresh: true,
//       });

//       // Smooth scrub timeline for reveals & blur transitions
//       const timeline = gsap.timeline({
//         scrollTrigger: {
//           trigger: story,
//           start: "top 80%",
//           end: "bottom 75%",
//           scrub: 0.6,
//           invalidateOnRefresh: true,
//         },
//       });

//       timeline.fromTo(
//         leftInner,
//         { opacity: 0.25, y: 24 },
//         { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" }
//       );

//       timeline.fromTo(
//         right,
//         { opacity: 0.25, y: 30 },
//         { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" },
//         "<"
//       );

//       storyBlocks.forEach((block) => {
//         const text = block.querySelector("p");
//         if (!text) return;

//         timeline.fromTo(
//           text,
//           {
//             opacity: 0.2,
//             filter: "blur(10px)",
//           },
//           {
//             opacity: 1,
//             filter: "blur(0px)",
//             duration: 1,
//             ease: "power2.out",
//           },
//           ">-0.35"
//         );
//       });
//     }, section);

//     return () => ctx.revert();
//   }, []);

//   return (
//     <section ref={sectionRef} className="book-time-info">
//       <div className="book-time-intro">
//         <h2>YOU CAN BOOK MY TIME.</h2>
//         <p>
//           And we can go out, hang out, talk, explore,
//           or just do something interesting together.
//         </p>
//       </div>

//       <div className="book-time-story">
//         <div className="book-time-left">
//           <div className="book-time-left-inner">
//             <span>BOOK MY TIME</span>
//             <h3>
//               Let&apos;s go out
//               <br />
//               and do something
//               <br />
//               together.
//             </h3>
//           </div>
//         </div>

//         <div className="book-time-right">
//           <div className="story-block">
//             <p>
//               Sometimes you don&apos;t need another meeting,
//               another notification, or another screen.
//             </p>
//           </div>

//           <div className="story-block">
//             <p>
//               You just need to get out for a while.
//             </p>
//           </div>

//           <div className="story-block">
//             <p>
//               Maybe we grab a coffee and talk about
//               absolutely nothing.
//             </p>
//           </div>

//           <div className="story-block">
//             <p>
//               Maybe we watch a movie, play chess,
//               explore somewhere new, or just walk around.
//             </p>
//           </div>

//           <div className="story-block">
//             <p>
//               And sometimes there doesn&apos;t even need
//               to be a plan.
//             </p>
//           </div>

//           <div className="story-block">
//             <p>
//               We can figure it out when we get there.
//             </p>
//           </div>

//           <div className="story-block">
//             <p className="story-final">
//               You bring the time.
//               <br />
//               I&apos;ll bring the company.
//             </p>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

// export default RouteBridge;







import { useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./RouteBridgeProps.css";
import BookTimeIntro from "./BookTimeIntro";

gsap.registerPlugin(ScrollTrigger);

export interface RouteBridgeProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  exploreLabel?: string;
  connectLabel?: string;
  connectHref?: string;
  onStartExplore: () => void;
  onConnectClick?: () => void;
}

function RouteBridge(_props: RouteBridgeProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const story = section.querySelector<HTMLElement>(".book-time-story");
      const leftInner = section.querySelector<HTMLElement>(".book-time-left-inner");
      const storyBlocks = gsap.utils.toArray<HTMLElement>(".story-block", section);

      if (!story || !leftInner) return;

      // Pin left block while scrolling through .book-time-story
      ScrollTrigger.create({
        trigger: story,
        start: "top 32%",
        end: "bottom 48%",
        pin: leftInner,
        pinSpacing: false,
        invalidateOnRefresh: true,
      });
      const mm = gsap.matchMedia();

      // Smoothly unblur and fade in each story paragraph as it enters view
      storyBlocks.forEach((block) => {
        const text = block.querySelector("p");
        if (!text) return;

        // gsap.fromTo(
        //   text,
        //   {
        //     x: -40,
        //     opacity: 0.9,
        //     filter: "blur(4px)",
            
        //   },
        //   {
        //     x: 0,
        //     opacity: 1,
        //     filter: "blur(0px)",
            

        //     scrollTrigger: {
        //       trigger: block,
        //       start: "top 90%",
        //       end: "top 40%",
        //       scrub: 0.9,
        //       invalidateOnRefresh: true,

        //     },
        //   }
        // );


        
        
        // 2. Exit: transition back into full blur as the block scrolls past
  
  
  mm.add("(min-width: 901px)", () => {


    gsap.fromTo(
      text,
      {
        x: -40,
        opacity: 0.9,
        filter: "blur(4px)",
      },
      {
        x: 0,
        opacity: 1,
        filter: "blur(0px)",
        ease: "none",
        scrollTrigger: {
          trigger: block,
          start: "top 95%",
          end: "top 40%",
          scrub: 0.9,
          invalidateOnRefresh: true,
        },
      }
    );

      gsap.fromTo(text, {filter: "blur(0px)",
    x: 0,
  },{
    opacity: 0.25,
    x: -40,
    filter: "blur(14px)",
    ease: "none",
    scrollTrigger: {
      trigger: block,
      start: "top 25%",
      end: "bottom 5%",
      scrub: 0.9,
      invalidateOnRefresh: true,

    },
  });
  });

  // Screens <= 900px: unblur and fade without horizontal x shift
  mm.add("(max-width: 900px)", () => {
    gsap.fromTo(
      text,
      {
        x: 0,
        y: 100,
        opacity: 1,
        filter: "blur(0px)",
      },
      {
        x: 0,
        y:-300,
        opacity: 0.3,
        filter: "blur(4px)",
        ease: "none",
        scrollTrigger: {
          trigger: block,
          start: "top 50%",
          end: "top 40%",
          scrub: 0.9,

          invalidateOnRefresh: true,
        },
      }
    );



//     gsap.set('.book-time-left', {
//     y: 200,
//   })

    
  });
//         gsap.fromTo(text, {filter: "blur(0px)",
//     x: 0,
//   },{
//     opacity: 0.25,
//     x: -40,
//     filter: "blur(14px)",
//     ease: "none",
//     scrollTrigger: {
//       trigger: block,
//       start: "top 25%",
//       end: "bottom 5%",
//       scrub: 0.9,
//       invalidateOnRefresh: true,

//     },
//   });
      });
      
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="book-time-info">

        <BookTimeIntro />

      <div className="book-time-story">
        <div className="book-time-left">
          <div className="book-time-left-inner">
            <span>BOOK MY TIME</span>
            <h3>
              Let&apos;s go out
              <br />
              and do something
              <br />
              together.
            </h3>
          </div>
        </div>

        <div className="book-time-right">
          <div className="story-block">
            <p>
              Sometimes you don&apos;t need another meeting,
              another notification, or another screen.
            </p>
          </div>

          <div className="story-block">
            <p>
              You just need to get out for a while.
            </p>
          </div>

          <div className="story-block">
            <p>
              Maybe we grab a coffee and talk about
              absolutely nothing.
            </p>
          </div>

          <div className="story-block">
            <p>
              Maybe we watch a movie, play chess,
              explore somewhere new, or just walk around.
            </p>
          </div>

          <div className="story-block">
            <p>
              And sometimes there doesn&apos;t even need
              to be a plan.
            </p>
          </div>

          <div className="story-block">
            <p>
              We can figure it out when we get there.
            </p>
          </div>

          <div className="story-block">
            <p className="story-final">
              You bring the time.
              <br />
              I&apos;ll bring the company.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default RouteBridge;