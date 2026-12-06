import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import "./BookJourney.css";

gsap.registerPlugin(ScrollTrigger, DrawSVGPlugin,MotionPathPlugin);


const BookJourney = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const routeRef = useRef<SVGPathElement>(null);
const pointRef = useRef<HTMLDivElement>(null);
const cameraRef = useRef<HTMLDivElement>(null);
  // animation...

//   useLayoutEffect(() => {
//   const ctx = gsap.context(() => {

//     if (!routeRef.current) return;

//     gsap.from(routeRef.current, {
//       drawSVG: "0%",
//       scrollTrigger: {
//         trigger: containerRef.current,
//         start: "top top",
//         end: "+=3000",
//         scrub: true,
//       },
//     });

//   }, containerRef);

//   return () => ctx.revert();
// }, []);
useLayoutEffect(() => {
  const ctx = gsap.context(() => {

    if (!routeRef.current || !pointRef.current) {
      return;
    }

    const point = pointRef.current;
    const camera = cameraRef.current;



    // const journey = gsap.to(point, {
    //   motionPath: {
    //     path: routeRef.current,
    //     align: routeRef.current,
    //     alignOrigin: [0.5, 0.5],
    //   },

    //   scrollTrigger: {
    //     trigger: containerRef.current,
    //     start: "top top",
    //     end: "+=3000",
    //     scrub: 0.5,
    //   },
    // });


    const updateCamera = () => {
      const pointX = Number(gsap.getProperty(point, "x"));
      const pointY = Number(gsap.getProperty(point, "y"));

      const viewportCenterX = window.innerWidth / 2;
      const viewportCenterY = window.innerHeight / 2;

      gsap.set(camera, {
        x: viewportCenterX - pointX,
        y: viewportCenterY - pointY,
      });
    };

    gsap.ticker.add(updateCamera);

    return () => {
      gsap.ticker.remove(updateCamera);
    };

  }, containerRef);

  return () => ctx.revert();
}, []);
useLayoutEffect(() => {
  const ctx = gsap.context(() => {

    if (!routeRef.current || !pointRef.current) {
      return;
    }

    gsap.to(pointRef.current, {
      motionPath: {
        path: routeRef.current,
        align: routeRef.current,
        alignOrigin: [0.5, 0.5],
      },

      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "+=6000",
        scrub: 0.5,
      },
    });

  }, containerRef);

  return () => ctx.revert();
}, []);

  return (
  <section
    ref={containerRef}
    className="book-journey"
  >
     <div
    ref={cameraRef}
    className="journey-camera"
  ></div>
    <div className="journey-map">

      <svg
        viewBox="0 0 1000 1800"
        className="journey-svg"
      >
        <path
          ref={routeRef}
          className="journey-route"
          d="
            M 500 100

            C 700 200, 800 300, 500 450

            C 200 600, 150 750, 500 850

            C 850 950, 900 1100, 500 1200

            C 150 1300, 200 1450, 500 1550

            C 700 1650, 650 1720, 500 1750
          "
        />
      </svg>
<div
  ref={pointRef}
  className="journey-point"
/>
    </div>
  </section>
);
};

export default BookJourney;