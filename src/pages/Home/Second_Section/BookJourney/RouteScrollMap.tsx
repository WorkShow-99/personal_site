// import React, { useEffect, useRef } from 'react';
// import gsap from 'gsap';
// import { ScrollTrigger } from 'gsap/ScrollTrigger';
// import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
// import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
// import './RouteScrollMap.css';
// import RouteStop, { type RouteStopItem } from './RouteStop';

// gsap.registerPlugin(ScrollTrigger, DrawSVGPlugin, MotionPathPlugin);

// const STAGGER_TIMES = [0.125, 0.305, 0.390, 0.560, 0.625, 0.815, 0.98];
// const SCROLL_DIST = 26;
// const MAP_TOP_OFFSET = 50;

// // const STOPS = [
// //   { label: 'ONE', x: 80, y: 600, isLast: false },
// //   { label: 'TWO', x: 1420, y: 420, isLast: false },
// //   { label: 'THREE', x: 1380, y: 820, isLast: false },
// //   { label: 'FOUR', x: 150, y: 1050, isLast: false },
// //   { label: 'FIVE', x: 690, y: 1380, isLast: false },
// //   { label: 'SIX', x: 1320, y: 1620, isLast: false },
// //   { label: 'SEVEN', x: 1020, y: 1580, isLast: false },
// //   { label: 'DONE', x: 820, y: 2020, isLast: true },
// // ];

// const STOP_SIZE = 72;
// // const STOPS = [
// //   { label: 'ONE', x: 80, y: 600, image: '/images/robot.png', isLast: false },
// //   { label: 'TWO', x: 1420, y: 420, image: '/images/python.png', isLast: false },
// //   { label: 'THREE', x: 1380, y: 820, image: '/images/minus.png', isLast: false },
// //   { label: 'FOUR', x: 150, y: 1050, image: '/images/cpu.png', isLast: false },
// //   { label: 'FIVE', x: 690, y: 1380, image: '/images/programing.png', isLast: false },
// //   { label: 'SIX', x: 1320, y: 1620, image: '/images/robot.png', isLast: false },
// //   { label: 'DONE', x: 820, y: 2020, image: '/images/cpu.png', isLast: true },
// // ];


// const STOPS: RouteStopItem[] = [
//   {
//     label: 'MEET',
//     subtitle: 'Foundation',
//     x: 80,
//     y: 600,
//     image: '/images/meet.png',
//   },
//   {
//     label: 'Idea',
//     subtitle: 'Automation',
//     x: 1420,
//     y: 420,
//     image: '/images/Idea.png',
//   },
//   {
//     label: 'GO OUT',
//     subtitle: 'Logic',
//     x: 1380,
//     y: 820,
//     image: '/images/go_out.png',
//   },
//   {
//     label: 'MOVIE',
//     // subtitle: 'Compute',
//     x: 150,
//     y: 1050,
//     image: '/images/movie.png',
//   },
//   {
//     label: 'Hangout Together',
//     // subtitle: 'Engineering',
//     x: 690,
//     y: 1380,
//     image: '/images/Coffee.png',
//   },
//   {
//     label: 'Meet Together ',
//     // subtitle: 'Scaling',
//     x: 1320,
//     y: 1620,
//     image: '/images/meet.png',
//   },
//   {
//     label: 'Thankyou',
//     subtitle: 'Complete',
//     x: 820,
//     y: 2020,
//     image: '/images/Thanks.png',
//     isLast: true,
//   },
// ];

// const ROUTE_PATH =
//   'M 800 110 s288.523 489.332-421.266 549.777c-159.465 13.58-259.244-150.702-12.996-312.581C608.837 185.319 1369.43 246.785 1401.36 400.336c23.58 113.423-425.531 264.483-236.338 331.51 209.038 74.059 285.398 52.835 25.989 162.851-215.318 91.318 189.649 315.633-232.993 218.873-465.853-106.65-966.347-173.973-389.023 82.94 152.938 68.06 143.091 231.48-126.902 171-200.503-44.91-266.694 223.06 157.51 230.63 424.204 7.57 892.777-71.96 600.947 86.02-291.833 157.99-753.396-16.49-765.979 57.1-12.584 73.59 58.611 112.07 350 250';

// const POINT_PATH =
//   'M821.767 105.048c0-5.546-4.503-10.05-10.05-10.05h-24.531c-5.547 0-10.05 4.504-10.05 10.05l20.367 30.516c5.547 0 24.264-30.516 24.264-30.516z';

// interface RouteScrollMapProps {
//   onConnectClick?: () => void;
// }

// export default function RouteScrollMap({ onConnectClick }: RouteScrollMapProps) {
//   const rootRef = useRef<HTMLElement>(null);
//   const scrollDistRef = useRef<HTMLDivElement>(null);
//   const containerRef = useRef<HTMLDivElement>(null);
//   const pointRef = useRef<SVGPathElement>(null);
//   const routeRef = useRef<SVGPathElement>(null);
//   const infoBtnRef = useRef<HTMLDivElement>(null);
//   const infoBoxRef = useRef<HTMLDivElement>(null);

//   const handleStartExplore = () => {
//     const distEl = scrollDistRef.current;
//     if (!distEl) return;
//     const top = distEl.getBoundingClientRect().top + window.scrollY;
//     window.scrollTo({ top, behavior: 'smooth' });
//   };
//   const POINT_SIZE = 64;
// const START_X = 800;
// const START_Y = 110;

//   useEffect(() => {
//     const ctx = gsap.context(() => {
//       const pointEl = pointRef.current;


      
      
//       const containerEl = containerRef.current;
//       const distEl = scrollDistRef.current;
//       if (!pointEl || !containerEl || !distEl) return;

//       const getScrollSpan = () => Math.max(1, window.innerHeight * SCROLL_DIST);

//       const setScrollHeight = () => {
//         gsap.set(distEl, {
//           width: '100%',
//           height: getScrollSpan() + window.innerHeight * 0.6,
//         });
//       };

//       const bbox = pointEl.getBBox();
//       gsap.set(pointEl, {
//         rotation: -37,
//         svgOrigin: `${bbox.x + bbox.width / 2} ${bbox.y + bbox.height / 2}`,
//       });

//       setScrollHeight();

//       gsap.set(containerEl, {
//         position: 'fixed',
//         left: 0,
//         top: 0,
//         opacity: 0,
//         visibility: 'hidden',
//       });

//       if (infoBtnRef.current) {
//         gsap.set(infoBtnRef.current, { opacity: 0, visibility: 'hidden' });
//       }

//       const handleFinal = () => {
//         gsap.to('.last', {
//           scale: 2,
//           duration: 0.2,
//           repeat: 1,
//           yoyo: true,
//         });
//       };

//       gsap
//         .timeline({
//           defaults: { duration: 1, ease: 'none' },
//           onComplete: handleFinal,
//           scrollTrigger: {
//             trigger: distEl,
//             start: 'top top',
//             end: () => `+=${getScrollSpan()}`,
//             scrub: 0.3,
//           },
//         })
//         .to(
//           pointEl,
//           {
//             motionPath: {
//               path: routeRef.current || '#theRoute',
//               align: routeRef.current || '#theRoute',
//               alignOrigin: [0.5, 0.5],
//               autoRotate: -90,
//             },
//           },
//           0
//         )
//         .from(routeRef.current || '#theRoute', { drawSVG: '0 0' }, 0)
//         .from(
//           '.stop',
//           {
//             autoAlpha: 0,
//             y: '-=100',
//             duration: 0.005,
//             stagger: (index) => STAGGER_TIMES[index],
//           },
//           0
//         );

//       const povDelay = 1;
//     //   const pointCenterX = bbox.x + bbox.width / 2;
//     //   const pointCenterY = bbox.y + bbox.height / 2 + MAP_TOP_OFFSET;


//     const pointCenterX = START_X;
// const pointCenterY = START_Y + MAP_TOP_OFFSET;

// gsap.set(pointEl, {
//   rotation: -37,
//   svgOrigin: `${pointCenterX} ${START_Y}`,
// });
//       const getTargetPos = () => {
//         const px = (gsap.getProperty(pointEl, 'x') as number) || 0;
//         const py = (gsap.getProperty(pointEl, 'y') as number) || 0;
//         return {
//           x: window.innerWidth / 2 - (pointCenterX + px),
//           y: window.innerHeight / 2 - (pointCenterY + py),
//         };
//       };

//       const initialTarget = getTargetPos();
//       const pos = { x: initialTarget.x, y: initialTarget.y };
//       const xSet = gsap.quickSetter(containerEl, 'x', 'px');
//       const ySet = gsap.quickSetter(containerEl, 'y', 'px');

//       const syncStageVisibility = () => {
//         const rect = distEl.getBoundingClientRect();
//         const vh = window.innerHeight;
//         const span = getScrollSpan();

//         // Fade in as top approaches top of viewport; fade out smoothly after route span ends
//         let alpha = 0;
//         if (rect.bottom <= 0 || rect.top >= vh * 0.7) {
//           alpha = 0;
//         } else if (rect.top > 0) {
//           alpha = gsap.utils.clamp(0, 1, 1 - rect.top / (vh * 0.7));
//         } else {
//           const scrolledPastSpan = Math.max(0, -rect.top - span);
//           alpha = gsap.utils.clamp(0, 1, 1 - scrolledPastSpan / (vh * 0.55));
//         }

//         const isVisible = alpha > 0.01;
//         containerEl.style.opacity = String(alpha);
//         containerEl.style.visibility = isVisible ? 'visible' : 'hidden';

//         if (infoBtnRef.current) {
//           infoBtnRef.current.style.opacity = String(alpha);
//           infoBtnRef.current.style.visibility = isVisible ? 'visible' : 'hidden';
//           infoBtnRef.current.style.pointerEvents = isVisible ? 'auto' : 'none';
//         }

//         if (!isVisible && infoBoxRef.current) {
//           gsap.set(infoBoxRef.current, { autoAlpha: 0 });
//         }
//       };

//       const tickHandler = () => {
//         syncStageVisibility();
//         const target = getTargetPos();
//         pos.x += (target.x - pos.x) * povDelay;
//         pos.y += (target.y - pos.y) * povDelay;
//         xSet(pos.x);
//         ySet(pos.y);
//       };

//       gsap.ticker.add(tickHandler);

//       const handleResize = () => {
//         setScrollHeight();
//         ScrollTrigger.refresh();
//       };

//       window.addEventListener('resize', handleResize);

//       const refreshTimer = window.setTimeout(() => {
//         ScrollTrigger.refresh();
//       }, 150);

//       if (infoBoxRef.current) {
//         gsap.set(infoBoxRef.current, { xPercent: -50, yPercent: -50, autoAlpha: 0 });
//       }

//       const infoTl = gsap
//         .timeline({ paused: true })
//         .to(infoBoxRef.current, { autoAlpha: 1, duration: 0.35, ease: 'power2.out' });

//       const infoBtn = infoBtnRef.current;
//       const onMouseEnter = () => infoTl.play();
//       const onMouseLeave = () => infoTl.reverse();

//       infoBtn?.addEventListener('mouseenter', onMouseEnter);
//       infoBtn?.addEventListener('mouseleave', onMouseLeave);

//       return () => {
//         window.clearTimeout(refreshTimer);
//         gsap.ticker.remove(tickHandler);
//         window.removeEventListener('resize', handleResize);
//         infoBtn?.removeEventListener('mouseenter', onMouseEnter);
//         infoBtn?.removeEventListener('mouseleave', onMouseLeave);
//       };
//     }, rootRef);

//     return () => ctx.revert();
//   }, []);

//   return (
//     <section ref={rootRef} className="route-scroll-section">
//       <div className="route-bridge">
//         <div className="route-bridge__card">
//           <span className="route-bridge__eyebrow">INTERACTIVE ROUTE</span>
//           <h2 className="route-bridge__title">Follow the path &amp; explore milestones</h2>
//           <p className="route-bridge__copy">
//             Scroll into the route to watch the marker travel checkpoint by checkpoint,
//             or reach out directly.
//           </p>
//           <div className="route-bridge__actions">
//             <button
//               type="button"
//               className="route-btn route-btn--primary"
//               onClick={handleStartExplore}
//             >
//               Start Exploring
//             </button>
//             {onConnectClick ? (
//               <button
//                 type="button"
//                 className="route-btn route-btn--secondary"
//                 onClick={onConnectClick}
//               >
//                 Connect With Me
//               </button>
//             ) : (
//               <a href="#contact" className="route-btn route-btn--secondary">
//                 Connect With Me
//               </a>
//             )}
//           </div>
//         </div>
//       </div>

//       <div ref={scrollDistRef} id="scrollDist" />

//       <div ref={containerRef} id="container">
//         {/* <svg id="map" width="1600" height="2000">
//           <path
//             id="line"
//             fill="none"
//             stroke="#585858"
//             strokeWidth="10"
//             d={ROUTE_PATH}
//           />
//           <path
//             ref={routeRef}
//             id="theRoute"
//             fill="none"
//             stroke="#6f6f6f"
//             strokeWidth="5"
//             d={ROUTE_PATH}
//           />

//           <circle cx="800" cy="110" fill="none" stroke="none" r="15" />

//           <path ref={pointRef} id="thePoint" fill="green" stroke="none" d={POINT_PATH} />

//           <text className="start" x="615" y="115">
//             START
//           </text>

//           {STOPS.map((stop) => (
//             <text
//               key={stop.label}
//               className={stop.isLast ? 'stop last' : 'stop'}
//               x={stop.x}
//               y={stop.y}
//             >
//               {stop.label}
//             </text>
//           ))}
//         </svg> */}

//         <svg id="map" width="1600" height="2000">
//   {/* Base track line: blue (or switch stroke to "#e11d48" for pink-red) */}
//   {/* <path
//     id="line"
//     fill="none"
//     stroke="#2563eb"
//     strokeWidth="10"
//     d={ROUTE_PATH}
//   /> */}

//   {/* Animated drawn route: bright cyan-blue so it stands out as it draws */}
//   {/* <path
//     ref={routeRef}
//     id="theRoute"
//     fill="none"
//     stroke="#38bdf8"
//     strokeWidth="5"
//     d={ROUTE_PATH}
//   /> */}

//   {/* <circle cx="800" cy="110" fill="none" stroke="none" r="15" /> */}

//   {/* Arrow / marker: green */}
//   {/* <path
//     ref={pointRef}
//     id="thePoint"
//     fill="#16a34a"
//     stroke="#052e16"
//     strokeWidth="2"
//     d={POINT_PATH}
//   /> */}
// {/* Thicker base track line (e.g., strokeWidth="18" or "24") */}
// <path
//   id="line"
//   fill="none"
//   stroke="#2563eb"
//   strokeWidth="22"
//   strokeLinecap="round"
//   strokeLinejoin="round"
//   d={ROUTE_PATH}
// />

// {/* Thicker animated drawn route */}
// <path
//   ref={routeRef}
//   id="theRoute"
//   fill="none"
//   stroke="#38bdf8"
//   strokeWidth="12"
//   strokeLinecap="round"
//   strokeLinejoin="round"
//   d={ROUTE_PATH}
// />

// <circle cx={START_X} cy={START_Y} fill="none" stroke="none" r="15" />

// {/* Image marker replacing the arrow path */}
// <image
//   ref={pointRef}
//   id="thePoint"
//   href="/images/robot.png"
//   x={START_X - POINT_SIZE / 2}
//   y={START_Y - POINT_SIZE / 2}
//   width={POINT_SIZE}
//   height={POINT_SIZE}
//   preserveAspectRatio="xMidYMid meet"
// />
//   <text className="start" x="615" y="115">
//     START
//   </text>

//   {/* {STOPS.map((stop) => (
//     <text
//       key={stop.label}
//       className={stop.isLast ? 'stop last' : 'stop'}
//       x={stop.x}
//       y={stop.y}
//     >
//       {stop.label}
//     </text>
//   ))} */}
//   {/* {STOPS.map((stop) => (
//   <g
//     key={stop.label}
//     className={stop.isLast ? 'stop last' : 'stop'}
//   >
//     <image
//       href={stop.image}
//       x={stop.x}
//       y={stop.y - STOP_SIZE - 10}
//       width={STOP_SIZE}
//       height={STOP_SIZE}
//       preserveAspectRatio="xMidYMid meet"
//     />
//     <text x={stop.x} y={stop.y}>
//       {stop.label}
//     </text>
//   </g>
// ))} */}


// {STOPS.map((stop) => (
//   <RouteStop
//     key={stop.label}
//     stop={stop}
//     imageSize={76}
//     onSelect={(selectedStop) => {
//       console.log('Selected stop:', selectedStop.label);
//     }}
//   />
// ))}
// </svg>
//       </div>

//       <div ref={infoBtnRef} className="infoButton">
//         INFO
//       </div>

//       <div ref={infoBoxRef} className="info">
//         <p>
//           How remains a moving POINT (along a path) so that it is always in the
//           same place of viewport: move the container, the path.
//           <br />
//           <br />
//           Resources: GSAP DrawSVG, MotionPath, ScrollTrigger
//         </p>
//       </div>
//     </section>
//   );
// }






















// import  { useEffect, useRef } from 'react';

// import gsap from 'gsap';
// import { ScrollTrigger } from 'gsap/ScrollTrigger';
// import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
// import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
// import RouteStop, { type RouteStopItem } from './RouteStop';
// import BookTimeIntro from './BookTimeIntro';

// import './RouteScrollMap.css';


// import RouteBridge from './RouteBridgeProps';


// gsap.registerPlugin(ScrollTrigger, DrawSVGPlugin, MotionPathPlugin);

// const STAGGER_TIMES = [0.125, 0.305, 0.390, 0.560, 0.625, 0.815, 0.98];

// const SCROLL_DIST = 36;

// const MAP_BASE_WIDTH = 1600;
// const MAP_BASE_HEIGHT = 2250;
// const MAP_TOP_OFFSET = 50;
// const POINT_SIZE = 84;

// const START_X = 835;

// const START_Y = 110;


// const WHEEL_ALIGN_X = 0.19;
// // Adjust between 0.82 and 0.96 depending on where the wheel sits inside ktm2.png
// const WHEEL_ALIGN_Y = 0.7;

// const STOPS: RouteStopItem[] = [
//   {
//     stepNumber: '01',
//     label: 'CHAT WITH ME',
//     subtitle: 'MEET',
//     description:
//       'Talk about life, tech, random ideas, or whatever is on your mind.',
//     x: 260,
//     y: 420,
//     image: '/images/meet.png',

//     canvas: 'editorial',

//   },
//   {
//     stepNumber: '02',
//     label: 'GRAB A COFFEE',
//     subtitle: 'IDEA',
//     description:
//       'Sit down, have a coffee, and actually get to know each other.',
//     x: 1320,
//     y: 520,
//     image: '/images/Coffee.png',

//     canvas: 'organic',

//   },
//   {
//     stepNumber: '03',
//     label: 'HANG OUT',
//     subtitle: 'GO OUT',
//     description:
//       'Go out, walk around, explore, shop, or simply spend some time together.',
//     x: 1300,
//     y: 960,
//     image: '/images/go_out.png',

//     canvas: 'organic',



//   },
//   {
//     stepNumber: '04',
//     label: 'WATCH A MOVIE',
//     subtitle: 'MOVIE',
//     description:
//       'Pick something interesting, grab some food, and enjoy the movie.',
//     x: 290,
//     y: 1180,
//     image: '/images/movie.png',

//     canvas: 'organic',


//   },
//   {
//     stepNumber: '05',
//     label: 'EXPLORE',
//     subtitle: 'HANGOUT TOGETHER',
//     description:
//       'Find somewhere neither of us has explored before.',
//     x: 780,
//     y: 1520,
//     image: '/images/Idea.png',

//     canvas: 'organic',


//   },
//   {
//     stepNumber: '06',
//     label: 'let\'s Go For A Ride',
//     subtitle: 'Ride Together',
//     description:
//       "Let's go for a bike ride, explore somewhere new, and enjoy the journey together.",
//     x: 1290,
//     y: 1840,
//     image: '/images/ride2.png',

//     canvas: 'organic',


//   },
//   {
//     stepNumber: '07',
//     label: 'SOMETHING ELSE',
//     subtitle: 'THANK YOU',
//     description:
//       "Don't see what you're looking for? Let's make our own plan.",
//     x: 820,
//     y: 2140,
//     image: '/images/Thanks.png',

//     canvas: 'organic',


//     isLast: true,
//   },
// ];


// // const ROUTE_PATH =

// //   'M 800 110 s288.523 489.332-421.266 549.777c-159.465 13.58-259.244-150.702-12.996-312.581C608.837 185.319 1369.43 246.785 1401.36 400.336c23.58 113.423-425.531 264.483-236.338 331.51 209.038 74.059 285.398 52.835 25.989 162.851-215.318 91.318 189.649 315.633-232.993 218.873-465.853-106.65-966.347-173.973-389.023 82.94 152.938 68.06 143.091 231.48-126.902 171-200.503-44.91-266.694 223.06 157.51 230.63 424.204 7.57 892.777-71.96 600.947 86.02-291.833 157.99-753.396-16.49-765.979 57.1-12.584 73.59 58.611 112.07 350 250';

// const ROUTE_PATH = `
//   M 800 110
//   C 620 230, 320 260, 260 420
//   C 210 550, 560 660, 920 560
//   C 1180 485, 1380 440, 1320 580
//   C 1260 720, 1360 800, 1300 960
//   C 1220 1160, 420 960, 290 1180
//   C 180 1360, 560 1420, 780 1520
//   C 1020 1630, 1380 1660, 1290 1840
//   C 1200 2020, 960 1980, 820 2140
// `.replace(/\s+/g, ' ').trim();


// interface RouteScrollMapProps {
//   onConnectClick?: () => void;
//   onStopSelect?: (stop: RouteStopItem) => void;
// }

// export default function RouteScrollMap({
  
//   onStopSelect,
// }: RouteScrollMapProps) {
//   const rootRef = useRef<HTMLElement>(null);
//   const scrollDistRef = useRef<HTMLDivElement>(null);
//   const containerRef = useRef<HTMLDivElement>(null);
//   const pointRef = useRef<SVGImageElement>(null);
//   const routeRef = useRef<SVGPathElement>(null);
//   const infoBtnRef = useRef<HTMLDivElement>(null);
//   const infoBoxRef = useRef<HTMLDivElement>(null);

//   const handleStartExplore = () => {
//     const distEl = scrollDistRef.current;
//     if (!distEl) return;
//     const top = distEl.getBoundingClientRect().top + window.scrollY;
//     window.scrollTo({ top, behavior: 'smooth' });
//   };

//   useEffect(() => {
//     const ctx = gsap.context(() => {
//       const pointEl = pointRef.current;
//       const containerEl = containerRef.current;
//       const distEl = scrollDistRef.current;
//       if (!pointEl || !containerEl || !distEl) return;

//       // Scales responsively across mobile, tablet, and desktop
//       const getMapScale = () =>
//         gsap.utils.clamp(0.46, 1.15, window.innerWidth / 1280);

//       let mapScale = getMapScale();

//       const applyMapDimensions = () => {
//         mapScale = getMapScale();
//         gsap.set(containerEl, {
//           width: MAP_BASE_WIDTH * mapScale,
//           height: MAP_BASE_HEIGHT * mapScale + MAP_TOP_OFFSET * mapScale,
//         });
//         gsap.set('#map', {
//           width: MAP_BASE_WIDTH * mapScale,
//           height: MAP_BASE_HEIGHT * mapScale,
//         });
//       };

//       const getScrollSpan = () => Math.max(1, window.innerHeight * SCROLL_DIST);

//       const setScrollHeight = () => {
//         gsap.set(distEl, {
//           width: '100%',
//           height: getScrollSpan() + window.innerHeight * 0.6,
//         });
//       };

//       gsap.set(pointEl, {
//         rotation: 45,
//   svgOrigin: `${START_X} ${START_Y - POINT_SIZE / 2 + POINT_SIZE * WHEEL_ALIGN_Y}`,
//       });

//       applyMapDimensions();
//       setScrollHeight();

//       gsap.set(containerEl, {
//         position: 'fixed',
//         left: 0,
//         top: 0,
//         opacity: 0,
//         visibility: 'hidden',
//       });

//       if (infoBtnRef.current) {
//         gsap.set(infoBtnRef.current, { opacity: 0, visibility: 'hidden' });
//       }

//       const handleFinal = () => {
//         gsap.to('.last', {
//           scale: 1.08,
//           transformOrigin: 'center center',
//           duration: 0.25,
//           repeat: 1,
//           yoyo: true,
//         });
//       };

//       gsap
//         .timeline({
//           defaults: { duration: 1, ease: 'none' },
//           onComplete: handleFinal,
//           scrollTrigger: {
//             trigger: distEl,
//             start: 'top top',
//             end: () => `+=${getScrollSpan()}`,
//             scrub: 0.3,
//           },
//         })
//         .to(
//           pointEl,
//           {
//            motionPath: {
//       path: routeRef.current || '#theRoute',
//       align: routeRef.current || '#theRoute',
//       alignOrigin: [WHEEL_ALIGN_X, WHEEL_ALIGN_Y],
//       autoRotate: -90,
//     },
//           },
//           0
//         )
//         .from(routeRef.current || '#theRoute', { drawSVG: '0 0' }, 0)
//         .from(
//           '.stop',
//           {
//             autoAlpha: 0,
//             y: '-=80',
//             duration: 0.005,
//             stagger: (index) => STAGGER_TIMES[index],
//           },
//           0
//         );

//       const povDelay = 1;

//       const getTargetPos = () => {
//         const px = ((gsap.getProperty(pointEl, 'x') as number) || 0) * mapScale;
//         const py = ((gsap.getProperty(pointEl, 'y') as number) || 0) * mapScale;
//         const pointScreenX = START_X * mapScale + px;
//         const pointScreenY = (START_Y + MAP_TOP_OFFSET) * mapScale + py;
//         return {
//           x: window.innerWidth / 2 - pointScreenX,
//           y: window.innerHeight / 2 - pointScreenY,
//         };
//       };

//       const initialTarget = getTargetPos();
//       const pos = { x: initialTarget.x, y: initialTarget.y };
//       const xSet = gsap.quickSetter(containerEl, 'x', 'px');
//       const ySet = gsap.quickSetter(containerEl, 'y', 'px');

//       const syncStageVisibility = () => {
//         const rect = distEl.getBoundingClientRect();
//         const vh = window.innerHeight;
//         const span = getScrollSpan();

//         let alpha = 0;
//         if (rect.bottom <= 0 || rect.top >= vh * 0.7) {
//           alpha = 0;
//         } else if (rect.top > 0) {
//           alpha = gsap.utils.clamp(0, 1, 1 - rect.top / (vh * 0.7));
//         } else {
//           const scrolledPastSpan = Math.max(0, -rect.top - span);
//           alpha = gsap.utils.clamp(0, 1, 1 - scrolledPastSpan / (vh * 0.55));
//         }

//         const isVisible = alpha > 0.01;
//         containerEl.style.opacity = String(alpha);
//         containerEl.style.visibility = isVisible ? 'visible' : 'hidden';

//         if (infoBtnRef.current) {
//           infoBtnRef.current.style.opacity = String(alpha);
//           infoBtnRef.current.style.visibility = isVisible ? 'visible' : 'hidden';
//           infoBtnRef.current.style.pointerEvents = isVisible ? 'auto' : 'none';
//         }

//         if (!isVisible && infoBoxRef.current) {
//           gsap.set(infoBoxRef.current, { autoAlpha: 0 });
//         }
//       };

//       const tickHandler = () => {
//         syncStageVisibility();
//         const target = getTargetPos();
//         pos.x += (target.x - pos.x) * povDelay;
//         pos.y += (target.y - pos.y) * povDelay;
//         xSet(pos.x);
//         ySet(pos.y);
//       };

//       gsap.ticker.add(tickHandler);

//       const handleResize = () => {
//         applyMapDimensions();
//         setScrollHeight();
//         ScrollTrigger.refresh();
//       };

//       window.addEventListener('resize', handleResize);

//       const refreshTimer = window.setTimeout(() => {
//         ScrollTrigger.refresh();
//       }, 150);

//       if (infoBoxRef.current) {
//         gsap.set(infoBoxRef.current, {
//           xPercent: -50,
//           yPercent: -50,
//           autoAlpha: 0,
//         });
//       }

//       const infoTl = gsap
//         .timeline({ paused: true })
//         .to(infoBoxRef.current, {
//           autoAlpha: 1,
//           duration: 0.35,
//           ease: 'power2.out',
//         });

//       const infoBtn = infoBtnRef.current;
//       const onMouseEnter = () => infoTl.play();
//       const onMouseLeave = () => infoTl.reverse();

//       infoBtn?.addEventListener('mouseenter', onMouseEnter);
//       infoBtn?.addEventListener('mouseleave', onMouseLeave);

//       return () => {
//         window.clearTimeout(refreshTimer);
//         gsap.ticker.remove(tickHandler);
//         window.removeEventListener('resize', handleResize);
//         infoBtn?.removeEventListener('mouseenter', onMouseEnter);
//         infoBtn?.removeEventListener('mouseleave', onMouseLeave);
//       };
//     }, rootRef);

//     return () => ctx.revert();
//   }, []);

//   return (
//     <section ref={rootRef} className="route-scroll-section">

//       {/* <div className="route-bridge">

//         <div className="route-bridge__card">
//           <span className="route-bridge__eyebrow">01 — 07 CONNECT &amp; EXPLORE</span>
//           <h2 className="route-bridge__title">
//             How we can hang out &amp; start exploring
//           </h2>
//           <p className="route-bridge__copy">
//             Chat about life and tech, grab a coffee, go out, watch a movie,
//             explore somewhere new, build a project together, or make our own plan.
//           </p>
//           <div className="route-bridge__actions">
//             <button
//               type="button"
//               className="route-btn route-btn--primary"
//               onClick={handleStartExplore}
//             >
//               Start Exploring
//             </button>
//             {onConnectClick ? (
//               <button
//                 type="button"
//                 className="route-btn route-btn--secondary"
//                 onClick={onConnectClick}
//               >
//                 Connect With Me
//               </button>
//             ) : (
//               <a href="#contact" className="route-btn route-btn--secondary">
//                 Connect With Me
//               </a>
//             )}
//           </div>
//         </div>

//       </div> */}

//  <BookTimeIntro />
//           {/* <RouteBridge onStartExplore={handleStartExplore} /> */}
//       <div ref={scrollDistRef} id="scrollDist" />
// {/* ---------------------------------------------- */}

//       <div ref={containerRef} id="container">
//         <svg
//           id="map"
//           viewBox={`0 0 ${MAP_BASE_WIDTH} ${MAP_BASE_HEIGHT}`}
//           width={MAP_BASE_WIDTH}
//           height={MAP_BASE_HEIGHT}
//         >
//           <path
//             ref={routeRef}
//             id="theRoute"
//             fill="none"
//             stroke="#e11d48"
//             strokeWidth="5"
//             strokeLinecap="round"
//             strokeLinejoin="round"
//             d={ROUTE_PATH}
//           />


//     {/* <path id="line" fill="none" stroke="#585858" stroke-width="10" d={ROUTE_PATH}/> */}


//           <image
//             ref={pointRef}
//             id="thePoint"
//             href="/images/ktm2.png"
//             x={START_X - POINT_SIZE / 2}
//             y={START_Y - POINT_SIZE / 2}
//             width={POINT_SIZE}
//             height={POINT_SIZE}
//             preserveAspectRatio="xMidYMid meet"
//           />



//           <text className="start" x="415" y="115">
//            So lets Meet and Explore.

//           </text>

//           {STOPS.map((stop) => (
//             <RouteStop
//               key={`${stop.stepNumber}-${stop.label}`}
//               stop={stop}
//               cardSize={420}
//               onSelect={onStopSelect}
//             />
//           ))}
//         </svg>
//       </div>

//       <div ref={infoBtnRef} className="infoButton">
//         INFO
//       </div>

//       {/* <div ref={infoBoxRef} className="info">
//         <p>
//           How remains a moving POINT (along a path) so that it is always in the
//           same place of viewport: move the container, the path.
//           <br />
//           <br />
//           Resources: GSAP DrawSVG, MotionPath, ScrollTrigger
//         </p>
//       </div> */}
//     </section>
//   );
// }















// import  { useEffect, useRef } from 'react';

// import gsap from 'gsap';
// import { ScrollTrigger } from 'gsap/ScrollTrigger';
// import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
// import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
// import RouteStop, { type RouteStopItem } from './RouteStop';
// import BookTimeIntro from './BookTimeIntro';
// import JourneyEndNav from './JourneyEndNav';

// import './RouteScrollMap.css';
// import './journeyChrome.css';


// import RouteBridge from './RouteBridgeProps';


// gsap.registerPlugin(ScrollTrigger, DrawSVGPlugin, MotionPathPlugin);

// const STAGGER_TIMES = [0.125, 0.305, 0.390, 0.560, 0.625, 0.815, 0.98];

// const SCROLL_DIST = 36;

// // After the route finishes the map "holds" for this many viewport-heights
// // (the end dock is on screen here) before the stage fades out.
// const END_HOLD_VH = 0.8;
// // Dock opens once the route is this far along (the last stop pops in at 0.98).
// const DOCK_AT = 0.99;

// const MAP_BASE_WIDTH = 1600;
// const MAP_BASE_HEIGHT = 2250;
// const MAP_TOP_OFFSET = 50;
// const POINT_SIZE = 84;

// const START_X = 835;

// const START_Y = 110;


// const WHEEL_ALIGN_X = 0.19;
// // Adjust between 0.82 and 0.96 depending on where the wheel sits inside ktm2.png
// const WHEEL_ALIGN_Y = 0.7;

// const STOPS: RouteStopItem[] = [
//   {
//     stepNumber: '01',
//     label: 'CHAT WITH ME',
//     subtitle: 'MEET',
//     description:
//       'Talk about life, tech, random ideas, or whatever is on your mind.',
//     x: 260,
//     y: 420,
//     image: '/images/meet.png',

//     canvas: 'editorial',

//   },
//   {
//     stepNumber: '02',
//     label: 'GRAB A COFFEE',
//     subtitle: 'IDEA',
//     description:
//       'Sit down, have a coffee, and actually get to know each other.',
//     x: 1320,
//     y: 520,
//     image: '/images/Coffee.png',

//     canvas: 'organic',

//   },
//   {
//     stepNumber: '03',
//     label: 'HANG OUT',
//     subtitle: 'GO OUT',
//     description:
//       'Go out, walk around, explore, shop, or simply spend some time together.',
//     x: 1300,
//     y: 960,
//     image: '/images/go_out.png',

//     canvas: 'organic',



//   },
//   {
//     stepNumber: '04',
//     label: 'WATCH A MOVIE',
//     subtitle: 'MOVIE',
//     description:
//       'Pick something interesting, grab some food, and enjoy the movie.',
//     x: 290,
//     y: 1180,
//     image: '/images/movie.png',

//     canvas: 'organic',


//   },
//   {
//     stepNumber: '05',
//     label: 'EXPLORE',
//     subtitle: 'HANGOUT TOGETHER',
//     description:
//       'Find somewhere neither of us has explored before.',
//     x: 780,
//     y: 1520,
//     image: '/images/Idea.png',

//     canvas: 'organic',


//   },
//   {
//     stepNumber: '06',
//     label: 'let\'s Go For A Ride',
//     subtitle: 'Ride Together',
//     description:
//       "Let's go for a bike ride, explore somewhere new, and enjoy the journey together.",
//     x: 1290,
//     y: 1840,
//     image: '/images/ride2.png',

//     canvas: 'organic',


//   },
//   {
//     stepNumber: '07',
//     label: 'SOMETHING ELSE',
//     subtitle: 'THANK YOU',
//     description:
//       "Don't see what you're looking for? Let's make our own plan.",
//     x: 820,
//     y: 2140,
//     image: '/images/Thanks.png',

//     canvas: 'organic',


//     isLast: true,
//   },
// ];


// // const ROUTE_PATH =

// //   'M 800 110 s288.523 489.332-421.266 549.777c-159.465 13.58-259.244-150.702-12.996-312.581C608.837 185.319 1369.43 246.785 1401.36 400.336c23.58 113.423-425.531 264.483-236.338 331.51 209.038 74.059 285.398 52.835 25.989 162.851-215.318 91.318 189.649 315.633-232.993 218.873-465.853-106.65-966.347-173.973-389.023 82.94 152.938 68.06 143.091 231.48-126.902 171-200.503-44.91-266.694 223.06 157.51 230.63 424.204 7.57 892.777-71.96 600.947 86.02-291.833 157.99-753.396-16.49-765.979 57.1-12.584 73.59 58.611 112.07 350 250';

// const ROUTE_PATH = `
//   M 800 110
//   C 620 230, 320 260, 260 420
//   C 210 550, 560 660, 920 560
//   C 1180 485, 1380 440, 1320 580
//   C 1260 720, 1360 800, 1300 960
//   C 1220 1160, 420 960, 290 1180
//   C 180 1360, 560 1420, 780 1520
//   C 1020 1630, 1380 1660, 1290 1840
//   C 1200 2020, 960 1980, 820 2140
// `.replace(/\s+/g, ' ').trim();


// interface RouteScrollMapProps {
//   onConnectClick?: () => void;
//   onBookClick?: () => void;
//   onStopSelect?: (stop: RouteStopItem) => void;
// }

// export default function RouteScrollMap({
//   onConnectClick,
//   onBookClick,
//   onStopSelect,
// }: RouteScrollMapProps) {
//   const rootRef = useRef<HTMLElement>(null);
//   const scrollDistRef = useRef<HTMLDivElement>(null);
//   const containerRef = useRef<HTMLDivElement>(null);
//   const pointRef = useRef<SVGImageElement>(null);
//   const routeRef = useRef<SVGPathElement>(null);
//   const infoBtnRef = useRef<HTMLDivElement>(null);
//   const infoBoxRef = useRef<HTMLDivElement>(null);
//   const dockRef = useRef<HTMLElement>(null);
//   const hudRef = useRef<HTMLDivElement>(null);
//   const hudBarRef = useRef<HTMLElement>(null);
//   const hudNumRef = useRef<HTMLSpanElement>(null);
//   const hudLabelRef = useRef<HTMLSpanElement>(null);
//   const hudCountRef = useRef<HTMLDivElement>(null);

//   const handleStartExplore = () => {
//     const distEl = scrollDistRef.current;
//     if (!distEl) return;
//     const top = distEl.getBoundingClientRect().top + window.scrollY;
//     window.scrollTo({ top, behavior: 'smooth' });
//   };

//   const handleReplay = () => {
//     const distEl = scrollDistRef.current;
//     if (!distEl) return;
//     const top = distEl.getBoundingClientRect().top + window.scrollY;
//     window.scrollTo({ top, behavior: 'smooth' });
//   };

//   useEffect(() => {
//     const ctx = gsap.context(() => {
//       const pointEl = pointRef.current;
//       const containerEl = containerRef.current;
//       const distEl = scrollDistRef.current;
//       if (!pointEl || !containerEl || !distEl) return;

//       // Scales responsively across mobile, tablet, and desktop
//       const getMapScale = () =>
//         gsap.utils.clamp(0.46, 1.15, window.innerWidth / 1280);

//       let mapScale = getMapScale();

//       const applyMapDimensions = () => {
//         mapScale = getMapScale();
//         gsap.set(containerEl, {
//           width: MAP_BASE_WIDTH * mapScale,
//           height: MAP_BASE_HEIGHT * mapScale + MAP_TOP_OFFSET * mapScale,
//         });
//         gsap.set('#map', {
//           width: MAP_BASE_WIDTH * mapScale,
//           height: MAP_BASE_HEIGHT * mapScale,
//         });
//       };

//       const getScrollSpan = () => Math.max(1, window.innerHeight * SCROLL_DIST);

//       const setScrollHeight = () => {
//         gsap.set(distEl, {
//           width: '100%',
//           height: getScrollSpan() + window.innerHeight * (0.6 + END_HOLD_VH),
//         });
//       };

//       gsap.set(pointEl, {
//         rotation: 45,
//   svgOrigin: `${START_X} ${START_Y - POINT_SIZE / 2 + POINT_SIZE * WHEEL_ALIGN_Y}`,
//       });

//       applyMapDimensions();
//       setScrollHeight();

//       gsap.set(containerEl, {
//         position: 'fixed',
//         left: 0,
//         top: 0,
//         opacity: 0,
//         visibility: 'hidden',
//       });

//       if (infoBtnRef.current) {
//         gsap.set(infoBtnRef.current, { opacity: 0, visibility: 'hidden' });
//       }
//       if (hudRef.current) {
//         gsap.set(hudRef.current, { opacity: 0, visibility: 'hidden' });
//       }

//       const handleFinal = () => {
//         gsap.to('.last', {
//           scale: 1.08,
//           transformOrigin: 'center center',
//           duration: 0.25,
//           repeat: 1,
//           yoyo: true,
//         });
//       };

//       gsap
//         .timeline({
//           defaults: { duration: 1, ease: 'none' },
//           onComplete: handleFinal,
//           scrollTrigger: {
//             trigger: distEl,
//             start: 'top top',
//             end: () => `+=${getScrollSpan()}`,
//             scrub: 0.3,
//           },
//         })
//         .to(
//           pointEl,
//           {
//            motionPath: {
//       path: routeRef.current || '#theRoute',
//       align: routeRef.current || '#theRoute',
//       alignOrigin: [WHEEL_ALIGN_X, WHEEL_ALIGN_Y],
//       autoRotate: -90,
//     },
//           },
//           0
//         )
//         .from(routeRef.current || '#theRoute', { drawSVG: '0 0' }, 0)
//         .from(
//           '.stop',
//           {
//             autoAlpha: 0,
//             y: '-=80',
//             duration: 0.02, // was 0.005: cards now drop in with a visible ease
//             ease: 'power3.out',
//             stagger: (index) => STAGGER_TIMES[index],
//           },
//           0
//         );

//       const povDelay = 1;

//       const getTargetPos = () => {
//         const px = ((gsap.getProperty(pointEl, 'x') as number) || 0) * mapScale;
//         const py = ((gsap.getProperty(pointEl, 'y') as number) || 0) * mapScale;
//         const pointScreenX = START_X * mapScale + px;
//         const pointScreenY = (START_Y + MAP_TOP_OFFSET) * mapScale + py;
//         return {
//           x: window.innerWidth / 2 - pointScreenX,
//           y: window.innerHeight / 2 - pointScreenY,
//         };
//       };

//       const initialTarget = getTargetPos();
//       const pos = { x: initialTarget.x, y: initialTarget.y };
//       const xSet = gsap.quickSetter(containerEl, 'x', 'px');
//       const ySet = gsap.quickSetter(containerEl, 'y', 'px');

//       const syncStageVisibility = () => {
//         const rect = distEl.getBoundingClientRect();
//         const vh = window.innerHeight;
//         const span = getScrollSpan();

//         let alpha = 0;
//         if (rect.bottom <= 0 || rect.top >= vh * 0.7) {
//           alpha = 0;
//         } else if (rect.top > 0) {
//           alpha = gsap.utils.clamp(0, 1, 1 - rect.top / (vh * 0.7));
//         } else {
//           const scrolledPastSpan = Math.max(
//             0,
//             -rect.top - span - vh * END_HOLD_VH
//           );
//           alpha = gsap.utils.clamp(0, 1, 1 - scrolledPastSpan / (vh * 0.55));
//         }

//         const isVisible = alpha > 0.01;
//         containerEl.style.opacity = String(alpha);
//         containerEl.style.visibility = isVisible ? 'visible' : 'hidden';

//         if (infoBtnRef.current) {
//           infoBtnRef.current.style.opacity = String(alpha);
//           infoBtnRef.current.style.visibility = isVisible ? 'visible' : 'hidden';
//           infoBtnRef.current.style.pointerEvents = isVisible ? 'auto' : 'none';
//         }

//         if (hudRef.current) {
//           hudRef.current.style.opacity = String(alpha);
//           hudRef.current.style.visibility = isVisible ? 'visible' : 'hidden';
//         }

//         if (!isVisible && infoBoxRef.current) {
//           gsap.set(infoBoxRef.current, { autoAlpha: 0 });
//         }
//       };

//       const tickHandler = () => {
//         syncStageVisibility();
//         const target = getTargetPos();
//         pos.x += (target.x - pos.x) * povDelay;
//         pos.y += (target.y - pos.y) * povDelay;
//         xSet(pos.x);
//         ySet(pos.y);
//       };

//       gsap.ticker.add(tickHandler);

//       let lastW = window.innerWidth;
//       let lastH = window.innerHeight;
//       const handleResize = () => {
//         // Mobile browsers fire `resize` whenever the URL bar shows/hides.
//         // Re-measuring then makes the map jump, so ignore small height-only changes.
//         const w = window.innerWidth;
//         const h = window.innerHeight;
//         if (w === lastW && Math.abs(h - lastH) < 140) return;
//         lastW = w;
//         lastH = h;
//         applyMapDimensions();
//         setScrollHeight();
//         ScrollTrigger.refresh();
//       };

//       window.addEventListener('resize', handleResize);

//       const refreshTimer = window.setTimeout(() => {
//         ScrollTrigger.refresh();
//       }, 150);

//       if (infoBoxRef.current) {
//         gsap.set(infoBoxRef.current, {
//           xPercent: -50,
//           yPercent: -50,
//           autoAlpha: 0,
//         });
//       }

//       const infoTl = gsap
//         .timeline({ paused: true })
//         .to(infoBoxRef.current, {
//           autoAlpha: 1,
//           duration: 0.35,
//           ease: 'power2.out',
//         });

//       const infoBtn = infoBtnRef.current;
//       const onMouseEnter = () => infoTl.play();
//       const onMouseLeave = () => infoTl.reverse();

//       infoBtn?.addEventListener('mouseenter', onMouseEnter);
//       infoBtn?.addEventListener('mouseleave', onMouseLeave);

//       /* ------------------------------------------------------------
//          PROGRESS HUD: bar + "03 / 07 · LABEL" counter
//       ------------------------------------------------------------ */
//       const barEl = hudBarRef.current;
//       const numEl = hudNumRef.current;
//       const labelEl = hudLabelRef.current;
//       const countEl = hudCountRef.current;
//       const setBar = barEl ? gsap.quickSetter(barEl, 'scaleX') : null;
//       let hudIndex = -1;

//       ScrollTrigger.create({
//         trigger: distEl,
//         start: 'top top',
//         end: () => `+=${getScrollSpan()}`,
//         invalidateOnRefresh: true,
//         onUpdate: (self) => {
//           const p = self.progress;
//           setBar?.(p);

//           let idx = 0; // 0 = before the first stop
//           STAGGER_TIMES.forEach((t, i) => {
//             if (p >= t) idx = i + 1;
//           });
//           if (idx === hudIndex || !numEl || !labelEl) return;
//           hudIndex = idx;

//           numEl.textContent = String(idx).padStart(2, '0');
//           labelEl.textContent = idx === 0 ? 'Start' : STOPS[idx - 1].label;
//           gsap.fromTo(
//             labelEl,
//             { yPercent: 110, opacity: 0 },
//             { yPercent: 0, opacity: 1, duration: 0.35, ease: 'power3.out', overwrite: true }
//           );
//           if (countEl) {
//             gsap.fromTo(
//               countEl,
//               { scale: 1.08 },
//               { scale: 1, duration: 0.4, ease: 'back.out(3)', overwrite: 'auto' }
//             );
//           }
//         },
//       });

//       /* ------------------------------------------------------------
//          END-OF-ROUTE DOCK: navbar that rises in when the route ends
//       ------------------------------------------------------------ */
//       const dockEl = dockRef.current;
//       if (dockEl) {
//         const reduceMotion = window.matchMedia(
//           '(prefers-reduced-motion: reduce)'
//         ).matches;
//         const dockParts = dockEl.querySelectorAll<HTMLElement>(
//           '.journey-dock__intro > *, .journey-dock__link, .journey-dock__btn'
//         );

//         gsap.set(dockEl, { autoAlpha: 0, yPercent: 130, scale: 0.94, rotation: 1.5 });

//         // little confetti burst from the top edge of the dock
//         const burst = () => {
//           if (reduceMotion) return;
//           const host = dockEl.querySelector<HTMLElement>('.journey-dock__burst');
//           if (!host) return;
//           const spread = dockEl.offsetWidth * 0.45;
//           const colours = ['#ff5405', '#d4f56a', '#e11d48', '#111111'];
//           for (let i = 0; i < 16; i++) {
//             const dot = document.createElement('i');
//             dot.className = 'journey-dock__dot';
//             dot.style.background = colours[i % colours.length];
//             host.appendChild(dot);
//             gsap.fromTo(
//               dot,
//               { x: 0, y: 0, scale: 0, opacity: 1 },
//               {
//                 x: gsap.utils.random(-spread, spread),
//                 y: gsap.utils.random(-150, -40),
//                 rotation: gsap.utils.random(-200, 200),
//                 scale: gsap.utils.random(0.6, 1.5),
//                 opacity: 0,
//                 duration: gsap.utils.random(0.8, 1.3),
//                 ease: 'power3.out',
//                 onComplete: () => dot.remove(),
//               }
//             );
//           }
//         };

//         const dockTl = gsap
//           .timeline({ paused: true })
//           .to(dockEl, {
//             autoAlpha: 1,
//             yPercent: 0,
//             scale: 1,
//             rotation: 0,
//             duration: 0.8,
//             ease: 'back.out(1.5)',
//           })
//           .from(
//             dockParts,
//             {
//               autoAlpha: 0,
//               y: 22,
//               scale: 0.85,
//               duration: 0.5,
//               stagger: 0.055,
//               ease: 'back.out(2)',
//             },
//             0.25
//           )
//           .add(burst, 0.2);

//         const speedIn = reduceMotion ? 50 : 1;
//         const speedOut = reduceMotion ? 50 : 1.8; // leaves faster than it arrives

//         let dockOpen = false;
//         const setDock = (open: boolean) => {
//           if (open === dockOpen) return;
//           dockOpen = open;
//           dockEl.dataset.open = String(open);
//           if (open) dockTl.timeScale(speedIn).play();
//           else dockTl.timeScale(speedOut).reverse();
//           if (countEl) {
//             gsap.to(countEl, {
//               autoAlpha: open ? 0 : 1,
//               duration: 0.3,
//               overwrite: 'auto',
//             });
//           }
//         };

//         ScrollTrigger.create({
//           trigger: distEl,
//           start: 'top top',
//           end: () => `+=${getScrollSpan() + window.innerHeight * END_HOLD_VH}`,
//           invalidateOnRefresh: true,
//           onUpdate: (self) => {
//             const scrolled = self.scroll() - self.start;
//             setDock(scrolled >= getScrollSpan() * DOCK_AT);
//           },
//           onLeave: () => setDock(false), // dock exits just as the map fades out
//           onLeaveBack: () => setDock(false),
//         });
//       }

//       return () => {
//         window.clearTimeout(refreshTimer);
//         gsap.ticker.remove(tickHandler);
//         window.removeEventListener('resize', handleResize);
//         infoBtn?.removeEventListener('mouseenter', onMouseEnter);
//         infoBtn?.removeEventListener('mouseleave', onMouseLeave);
//       };
//     }, rootRef);

//     return () => ctx.revert();
//   }, []);

//   return (
//     <section ref={rootRef} className="route-scroll-section">

//       {/* <div className="route-bridge">

//         <div className="route-bridge__card">
//           <span className="route-bridge__eyebrow">01 — 07 CONNECT &amp; EXPLORE</span>
//           <h2 className="route-bridge__title">
//             How we can hang out &amp; start exploring
//           </h2>
//           <p className="route-bridge__copy">
//             Chat about life and tech, grab a coffee, go out, watch a movie,
//             explore somewhere new, build a project together, or make our own plan.
//           </p>
//           <div className="route-bridge__actions">
//             <button
//               type="button"
//               className="route-btn route-btn--primary"
//               onClick={handleStartExplore}
//             >
//               Start Exploring
//             </button>
//             {onConnectClick ? (
//               <button
//                 type="button"
//                 className="route-btn route-btn--secondary"
//                 onClick={onConnectClick}
//               >
//                 Connect With Me
//               </button>
//             ) : (
//               <a href="#contact" className="route-btn route-btn--secondary">
//                 Connect With Me
//               </a>
//             )}
//           </div>
//         </div>

//       </div> */}

//  <BookTimeIntro />
//           {/* <RouteBridge onStartExplore={handleStartExplore} /> */}
//       <div ref={scrollDistRef} id="scrollDist" />
// {/* ---------------------------------------------- */}

//       <div ref={containerRef} id="container">
//         <svg
//           id="map"
//           viewBox={`0 0 ${MAP_BASE_WIDTH} ${MAP_BASE_HEIGHT}`}
//           width={MAP_BASE_WIDTH}
//           height={MAP_BASE_HEIGHT}
//         >
//           <path
//             ref={routeRef}
//             id="theRoute"
//             fill="none"
//             stroke="#e11d48"
//             strokeWidth="5"
//             strokeLinecap="round"
//             strokeLinejoin="round"
//             d={ROUTE_PATH}
//           />


//     {/* <path id="line" fill="none" stroke="#585858" stroke-width="10" d={ROUTE_PATH}/> */}


//           <image
//             ref={pointRef}
//             id="thePoint"
//             href="/images/ktm2.png"
//             x={START_X - POINT_SIZE / 2}
//             y={START_Y - POINT_SIZE / 2}
//             width={POINT_SIZE}
//             height={POINT_SIZE}
//             preserveAspectRatio="xMidYMid meet"
//           />



//           <text className="start" x="415" y="115">
//            So lets Meet and Explore.

//           </text>

//           {STOPS.map((stop) => (
//             <RouteStop
//               key={`${stop.stepNumber}-${stop.label}`}
//               stop={stop}
//               cardSize={420}
//               onSelect={onStopSelect}
//             />
//           ))}
//         </svg>
//       </div>

//       <div ref={infoBtnRef} className="infoButton">
//         INFO
//       </div>

//       {/* progress HUD (bar + counter), follows the stage's fade in/out */}
//       <div ref={hudRef} className="route-hud" aria-hidden="true">
//         <div ref={hudCountRef} className="route-hud__count">
//           <span ref={hudNumRef} className="route-hud__num">00</span>
//           <span className="route-hud__of">/ {String(STOPS.length).padStart(2, '0')}</span>
//           <span className="route-hud__label">
//             <span ref={hudLabelRef}>Start</span>
//           </span>
//         </div>
//         <div className="route-hud__bar">
//           <i ref={hudBarRef} />
//         </div>
//       </div>

//       {/* navbar that appears when the route ends */}
//       <JourneyEndNav
//         ref={dockRef}
//         onChat={onConnectClick}
//         onBook={onBookClick}
//         onReplay={handleReplay}
//       />

//       {/* <div ref={infoBoxRef} className="info">
//         <p>
//           How remains a moving POINT (along a path) so that it is always in the
//           same place of viewport: move the container, the path.
//           <br />
//           <br />
//           Resources: GSAP DrawSVG, MotionPath, ScrollTrigger
//         </p>
//       </div> */}
//     </section>
//   );
// }









import  { useEffect, useRef } from 'react';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import RouteStop, { type RouteStopItem } from './RouteStop';
import BookTimeIntro from './BookTimeIntro';
// @ts-expect-error JourneyFooter is a JSX module without a TypeScript declaration.
import JourneyFooter from './JourneyFooter';

import './RouteScrollMap.css';
import './journeyChrome.css';


import RouteBridge from './RouteBridgeProps';


gsap.registerPlugin(ScrollTrigger, DrawSVGPlugin, MotionPathPlugin);

const STAGGER_TIMES = [0.125, 0.305, 0.390, 0.560, 0.625, 0.815, 0.98];

const SCROLL_DIST = 36;

// After the route finishes the map "holds" for this many viewport-heights
// (the end footer is on screen here) before the stage fades out.
const END_HOLD_VH = 0.8;
// Footer opens once the route is this far along (the last stop pops in at 0.98).
const DOCK_AT = 0.99;

const MAP_BASE_WIDTH = 1600;
const MAP_BASE_HEIGHT = 2250;
const MAP_TOP_OFFSET = 50;
const POINT_SIZE = 84;

const START_X = 835;

const START_Y = 110;


const WHEEL_ALIGN_X = 0.19;
// Adjust between 0.82 and 0.96 depending on where the wheel sits inside ktm2.png
const WHEEL_ALIGN_Y = 0.7;

const STOPS: RouteStopItem[] = [
  {
    stepNumber: '01',
    label: 'CHAT WITH ME',
    subtitle: 'MEET',
    description:
      'Talk about life, tech, random ideas, or whatever is on your mind.',
    x: 260,
    y: 420,
    image: '/images/meet.png',

    canvas: 'editorial',

  },
  {
    stepNumber: '02',
    label: 'GRAB A COFFEE',
    subtitle: 'IDEA',
    description:
      'Sit down, have a coffee, and actually get to know each other.',
    x: 1320,
    y: 520,
    image: '/images/Coffee.png',

    canvas: 'organic',

  },
  {
    stepNumber: '03',
    label: 'HANG OUT',
    subtitle: 'GO OUT',
    description:
      'Go out, walk around, explore, shop, or simply spend some time together.',
    x: 1300,
    y: 960,
    image: '/images/go_out.png',

    canvas: 'organic',



  },
  {
    stepNumber: '04',
    label: 'WATCH A MOVIE',
    subtitle: 'MOVIE',
    description:
      'Pick something interesting, grab some food, and enjoy the movie.',
    x: 290,
    y: 1180,
    image: '/images/movie.png',

    canvas: 'organic',


  },
  {
    stepNumber: '05',
    label: 'EXPLORE',
    subtitle: 'HANGOUT TOGETHER',
    description:
      'Find somewhere neither of us has explored before.',
    x: 780,
    y: 1520,
    image: '/images/Idea.png',

    canvas: 'organic',


  },
  {
    stepNumber: '06',
    label: 'let\'s Go For A Ride',
    subtitle: 'Ride Together',
    description:
      "Let's go for a bike ride, explore somewhere new, and enjoy the journey together.",
    x: 1290,
    y: 1840,
    image: '/images/ride2.png',

    canvas: 'organic',


  },
  {
    stepNumber: '07',
    label: 'SOMETHING ELSE',
    subtitle: 'THANK YOU',
    description:
      "Don't see what you're looking for? Let's make our own plan.",
    x: 820,
    y: 2140,
    image: '/images/Thanks.png',

    canvas: 'organic',


    isLast: true,
  },
];


// const ROUTE_PATH =

//   'M 800 110 s288.523 489.332-421.266 549.777c-159.465 13.58-259.244-150.702-12.996-312.581C608.837 185.319 1369.43 246.785 1401.36 400.336c23.58 113.423-425.531 264.483-236.338 331.51 209.038 74.059 285.398 52.835 25.989 162.851-215.318 91.318 189.649 315.633-232.993 218.873-465.853-106.65-966.347-173.973-389.023 82.94 152.938 68.06 143.091 231.48-126.902 171-200.503-44.91-266.694 223.06 157.51 230.63 424.204 7.57 892.777-71.96 600.947 86.02-291.833 157.99-753.396-16.49-765.979 57.1-12.584 73.59 58.611 112.07 350 250';

const ROUTE_PATH = `
  M 800 110
  C 620 230, 320 260, 260 420
  C 210 550, 560 660, 920 560
  C 1180 485, 1380 440, 1320 580
  C 1260 720, 1360 800, 1300 960
  C 1220 1160, 420 960, 290 1180
  C 180 1360, 560 1420, 780 1520
  C 1020 1630, 1380 1660, 1290 1840
  C 1200 2020, 960 1980, 820 2140
`.replace(/\s+/g, ' ').trim();


interface RouteScrollMapProps {
  onConnectClick?: () => void;
  onBookClick?: () => void;
  onStopSelect?: (stop: RouteStopItem) => void;
}

export default function RouteScrollMap({
  onConnectClick,
  onBookClick,
  onStopSelect,
}: RouteScrollMapProps) {
  const rootRef = useRef<HTMLElement>(null);
  const scrollDistRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const pointRef = useRef<SVGImageElement>(null);
  const routeRef = useRef<SVGPathElement>(null);
  const infoBtnRef = useRef<HTMLDivElement>(null);
  const infoBoxRef = useRef<HTMLDivElement>(null);
  const dockRef = useRef<HTMLElement>(null);
  const hudRef = useRef<HTMLDivElement>(null);
  const hudBarRef = useRef<HTMLElement>(null);
  const hudNumRef = useRef<HTMLSpanElement>(null);
  const hudLabelRef = useRef<HTMLSpanElement>(null);
  const hudCountRef = useRef<HTMLDivElement>(null);

  const handleStartExplore = () => {
    const distEl = scrollDistRef.current;
    if (!distEl) return;
    const top = distEl.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top, behavior: 'smooth' });
  };

  const handleReplay = () => {
    const distEl = scrollDistRef.current;
    if (!distEl) return;
    const top = distEl.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top, behavior: 'smooth' });
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      const pointEl = pointRef.current;
      const containerEl = containerRef.current;
      const distEl = scrollDistRef.current;
      if (!pointEl || !containerEl || !distEl) return;

      // Scales responsively across mobile, tablet, and desktop
      const getMapScale = () =>
        gsap.utils.clamp(0.46, 1.15, window.innerWidth / 1280);

      let mapScale = getMapScale();

      const applyMapDimensions = () => {
        mapScale = getMapScale();
        gsap.set(containerEl, {
          width: MAP_BASE_WIDTH * mapScale,
          height: MAP_BASE_HEIGHT * mapScale + MAP_TOP_OFFSET * mapScale,
        });
        gsap.set('#map', {
          width: MAP_BASE_WIDTH * mapScale,
          height: MAP_BASE_HEIGHT * mapScale,
        });
      };

      const getScrollSpan = () => Math.max(1, window.innerHeight * SCROLL_DIST);

      const setScrollHeight = () => {
        gsap.set(distEl, {
          width: '100%',
          height: getScrollSpan() + window.innerHeight * (0.6 + END_HOLD_VH),
        });
      };

      gsap.set(pointEl, {
        rotation: 45,
  svgOrigin: `${START_X} ${START_Y - POINT_SIZE / 2 + POINT_SIZE * WHEEL_ALIGN_Y}`,
      });

      applyMapDimensions();
      setScrollHeight();

      gsap.set(containerEl, {
        position: 'fixed',
        left: 0,
        top: 0,
        opacity: 0,
        visibility: 'hidden',
      });

      if (infoBtnRef.current) {
        gsap.set(infoBtnRef.current, { opacity: 0, visibility: 'hidden' });
      }
      if (hudRef.current) {
        gsap.set(hudRef.current, { opacity: 0, visibility: 'hidden' });
      }

      const handleFinal = () => {
        gsap.to('.last', {
          scale: 1.08,
          transformOrigin: 'center center',
          duration: 0.25,
          repeat: 1,
          yoyo: true,
        });
      };

      gsap
        .timeline({
          defaults: { duration: 1, ease: 'none' },
          onComplete: handleFinal,
          scrollTrigger: {
            trigger: distEl,
            start: 'top top',
            end: () => `+=${getScrollSpan()}`,
            scrub: 0.3,
          },
        })
        .to(
          pointEl,
          {
           motionPath: {
      path: routeRef.current || '#theRoute',
      align: routeRef.current || '#theRoute',
      alignOrigin: [WHEEL_ALIGN_X, WHEEL_ALIGN_Y],
      autoRotate: -90,
    },
          },
          0
        )
        .from(routeRef.current || '#theRoute', { drawSVG: '0 0' }, 0)
        .from(
          '.stop',
          {
            autoAlpha: 0,
            y: '-=80',
            duration: 0.02, // was 0.005: cards now drop in with a visible ease
            ease: 'power3.out',
            stagger: (index) => STAGGER_TIMES[index],
          },
          0
        );

      const povDelay = 1;

      // When the end footer opens, the camera lifts so the last card stays
      // visible above it instead of being covered.
      const cam = { lift: 0 };

      const getTargetPos = () => {
        const px = ((gsap.getProperty(pointEl, 'x') as number) || 0) * mapScale;
        const py = ((gsap.getProperty(pointEl, 'y') as number) || 0) * mapScale;
        const pointScreenX = START_X * mapScale + px;
        const pointScreenY = (START_Y + MAP_TOP_OFFSET) * mapScale + py;
        return {
          x: window.innerWidth / 2 - pointScreenX,
          y: window.innerHeight / 2 - pointScreenY - cam.lift,
        };
      };

      const initialTarget = getTargetPos();
      const pos = { x: initialTarget.x, y: initialTarget.y };
      const xSet = gsap.quickSetter(containerEl, 'x', 'px');
      const ySet = gsap.quickSetter(containerEl, 'y', 'px');

      const syncStageVisibility = () => {
        const rect = distEl.getBoundingClientRect();
        const vh = window.innerHeight;
        const span = getScrollSpan();

        let alpha = 0;
        if (rect.bottom <= 0 || rect.top >= vh * 0.7) {
          alpha = 0;
        } else if (rect.top > 0) {
          alpha = gsap.utils.clamp(0, 1, 1 - rect.top / (vh * 0.7));
        } else {
          const scrolledPastSpan = Math.max(
            0,
            -rect.top - span - vh * END_HOLD_VH
          );
          alpha = gsap.utils.clamp(0, 1, 1 - scrolledPastSpan / (vh * 0.55));
        }

        const isVisible = alpha > 0.01;
        containerEl.style.opacity = String(alpha);
        containerEl.style.visibility = isVisible ? 'visible' : 'hidden';

        if (infoBtnRef.current) {
          infoBtnRef.current.style.opacity = String(alpha);
          infoBtnRef.current.style.visibility = isVisible ? 'visible' : 'hidden';
          infoBtnRef.current.style.pointerEvents = isVisible ? 'auto' : 'none';
        }

        if (hudRef.current) {
          hudRef.current.style.opacity = String(alpha);
          hudRef.current.style.visibility = isVisible ? 'visible' : 'hidden';
        }

        if (!isVisible && infoBoxRef.current) {
          gsap.set(infoBoxRef.current, { autoAlpha: 0 });
        }
      };

      const tickHandler = () => {
        syncStageVisibility();
        const target = getTargetPos();
        pos.x += (target.x - pos.x) * povDelay;
        pos.y += (target.y - pos.y) * povDelay;
        xSet(pos.x);
        ySet(pos.y);
      };

      gsap.ticker.add(tickHandler);

      let lastW = window.innerWidth;
      let lastH = window.innerHeight;
      const handleResize = () => {
        // Mobile browsers fire `resize` whenever the URL bar shows/hides.
        // Re-measuring then makes the map jump, so ignore small height-only changes.
        const w = window.innerWidth;
        const h = window.innerHeight;
        if (w === lastW && Math.abs(h - lastH) < 140) return;
        lastW = w;
        lastH = h;
        applyMapDimensions();
        setScrollHeight();
        ScrollTrigger.refresh();
      };

      window.addEventListener('resize', handleResize);

      const refreshTimer = window.setTimeout(() => {
        ScrollTrigger.refresh();
      }, 150);

      if (infoBoxRef.current) {
        gsap.set(infoBoxRef.current, {
          xPercent: -50,
          yPercent: -50,
          autoAlpha: 0,
        });
      }

      const infoTl = gsap
        .timeline({ paused: true })
        .to(infoBoxRef.current, {
          autoAlpha: 1,
          duration: 0.35,
          ease: 'power2.out',
        });

      const infoBtn = infoBtnRef.current;
      const onMouseEnter = () => infoTl.play();
      const onMouseLeave = () => infoTl.reverse();

      infoBtn?.addEventListener('mouseenter', onMouseEnter);
      infoBtn?.addEventListener('mouseleave', onMouseLeave);

      /* ------------------------------------------------------------
         PROGRESS HUD: bar + "03 / 07 · LABEL" counter
      ------------------------------------------------------------ */
      const barEl = hudBarRef.current;
      const numEl = hudNumRef.current;
      const labelEl = hudLabelRef.current;
      const countEl = hudCountRef.current;
      const setBar = barEl ? gsap.quickSetter(barEl, 'scaleX') : null;
      let hudIndex = -1;

      ScrollTrigger.create({
        trigger: distEl,
        start: 'top top',
        end: () => `+=${getScrollSpan()}`,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const p = self.progress;
          setBar?.(p);

          let idx = 0; // 0 = before the first stop
          STAGGER_TIMES.forEach((t, i) => {
            if (p >= t) idx = i + 1;
          });
          if (idx === hudIndex || !numEl || !labelEl) return;
          hudIndex = idx;

          numEl.textContent = String(idx).padStart(2, '0');
          labelEl.textContent = idx === 0 ? 'Start' : STOPS[idx - 1].label;
          gsap.fromTo(
            labelEl,
            { yPercent: 110, opacity: 0 },
            { yPercent: 0, opacity: 1, duration: 0.35, ease: 'power3.out', overwrite: true }
          );
          if (countEl) {
            gsap.fromTo(
              countEl,
              { scale: 1.08 },
              { scale: 1, duration: 0.4, ease: 'back.out(3)', overwrite: 'auto' }
            );
          }
        },
      });

      /* ------------------------------------------------------------
         END-OF-ROUTE FOOTER: slides up when the route ends
      ------------------------------------------------------------ */
      const dockEl = dockRef.current;
      if (dockEl) {
        const reduceMotion = window.matchMedia(
          '(prefers-reduced-motion: reduce)'
        ).matches;
        const q = <T extends HTMLElement>(sel: string) =>
          dockEl.querySelectorAll<T>(sel);

        const lines = q('.journey-footer__line > span');
        const fadeUp = q(
          '.journey-footer__eyebrow, .journey-footer__col h3, .journey-footer__col li, .journey-footer__bottom'
        );
        const buttons = q('.journey-footer__btn');

        gsap.set(dockEl, { autoAlpha: 0, yPercent: 100 });

        // confetti burst along the top edge of the footer
        const burst = () => {
          if (reduceMotion) return;
          const host = dockEl.querySelector<HTMLElement>('.journey-footer__burst');
          if (!host) return;
          const spread = dockEl.offsetWidth * 0.48;
          const colours = ['#ff5405', '#d4f56a', '#e11d48', '#faf8f3'];
          for (let i = 0; i < 22; i++) {
            const dot = document.createElement('i');
            dot.className = 'journey-footer__dot';
            dot.style.background = colours[i % colours.length];
            host.appendChild(dot);
            gsap.fromTo(
              dot,
              { x: gsap.utils.random(-spread, spread) * 0.3, y: 0, scale: 0, opacity: 1 },
              {
                x: gsap.utils.random(-spread, spread),
                y: gsap.utils.random(-190, -50),
                rotation: gsap.utils.random(-220, 220),
                scale: gsap.utils.random(0.6, 1.6),
                opacity: 0,
                duration: gsap.utils.random(0.9, 1.5),
                ease: 'power3.out',
                onComplete: () => dot.remove(),
              }
            );
          }
        };

        const dockTl = gsap
          .timeline({ paused: true })
          .to(dockEl, {
            autoAlpha: 1,
            yPercent: 0,
            duration: 0.9,
            ease: 'power4.out',
          })
          // headline lines slide up through their masks
          .from(lines, { yPercent: 115, duration: 0.8, stagger: 0.1, ease: 'power4.out' }, 0.25)
          // everything else fades up in a quick cascade
          .from(
            fadeUp,
            { autoAlpha: 0, y: 24, duration: 0.5, stagger: 0.035, ease: 'power3.out' },
            0.45
          )
          .from(
            buttons,
            { autoAlpha: 0, scale: 0.8, duration: 0.6, stagger: 0.08, ease: 'back.out(2.2)' },
            0.7
          )
          .add(burst, 0.3);

        const speedIn = reduceMotion ? 50 : 1;
        const speedOut = reduceMotion ? 50 : 1.8; // leaves faster than it arrives

        let dockOpen = false;
        const setDock = (open: boolean) => {
          if (open === dockOpen) return;
          dockOpen = open;
          dockEl.dataset.open = String(open);
          if (open) dockTl.timeScale(speedIn).play();
          else dockTl.timeScale(speedOut).reverse();

          // lift / lower the camera by half the footer's height
          gsap.to(cam, {
            lift: open ? dockEl.offsetHeight * 0.5 : 0,
            duration: reduceMotion ? 0.01 : 0.9,
            ease: 'power3.inOut',
            overwrite: true,
          });

          if (countEl) {
            gsap.to(countEl, {
              autoAlpha: open ? 0 : 1,
              duration: 0.3,
              overwrite: 'auto',
            });
          }
        };

        ScrollTrigger.create({
          trigger: distEl,
          start: 'top top',
          end: () => `+=${getScrollSpan() + window.innerHeight * END_HOLD_VH}`,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const scrolled = self.scroll() - self.start;
            setDock(scrolled >= getScrollSpan() * DOCK_AT);
          },
          onLeave: () => setDock(false), // footer exits just as the map fades out
          onLeaveBack: () => setDock(false),
        });
      }

      return () => {
        window.clearTimeout(refreshTimer);
        gsap.ticker.remove(tickHandler);
        window.removeEventListener('resize', handleResize);
        infoBtn?.removeEventListener('mouseenter', onMouseEnter);
        infoBtn?.removeEventListener('mouseleave', onMouseLeave);
      };
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={rootRef} className="route-scroll-section">

      {/* <div className="route-bridge">

        <div className="route-bridge__card">
          <span className="route-bridge__eyebrow">01 — 07 CONNECT &amp; EXPLORE</span>
          <h2 className="route-bridge__title">
            How we can hang out &amp; start exploring
          </h2>
          <p className="route-bridge__copy">
            Chat about life and tech, grab a coffee, go out, watch a movie,
            explore somewhere new, build a project together, or make our own plan.
          </p>
          <div className="route-bridge__actions">
            <button
              type="button"
              className="route-btn route-btn--primary"
              onClick={handleStartExplore}
            >
              Start Exploring
            </button>
            {onConnectClick ? (
              <button
                type="button"
                className="route-btn route-btn--secondary"
                onClick={onConnectClick}
              >
                Connect With Me
              </button>
            ) : (
              <a href="#contact" className="route-btn route-btn--secondary">
                Connect With Me
              </a>
            )}
          </div>
        </div>

      </div> */}

 <BookTimeIntro />
          {/* <RouteBridge onStartExplore={handleStartExplore} /> */}
      <div ref={scrollDistRef} id="scrollDist" />
{/* ---------------------------------------------- */}

      <div ref={containerRef} id="container">
        <svg
          id="map"
          viewBox={`0 0 ${MAP_BASE_WIDTH} ${MAP_BASE_HEIGHT}`}
          width={MAP_BASE_WIDTH}
          height={MAP_BASE_HEIGHT}
        >
          <path
            ref={routeRef}
            id="theRoute"
            fill="none"
            stroke="#e11d48"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
            d={ROUTE_PATH}
          />


    {/* <path id="line" fill="none" stroke="#585858" stroke-width="10" d={ROUTE_PATH}/> */}


          <image
            ref={pointRef}
            id="thePoint"
            href="/images/ktm2.png"
            x={START_X - POINT_SIZE / 2}
            y={START_Y - POINT_SIZE / 2}
            width={POINT_SIZE}
            height={POINT_SIZE}
            preserveAspectRatio="xMidYMid meet"
          />



          <text className="start" x="415" y="115">
           So lets Meet and Explore.

          </text>

          {STOPS.map((stop) => (
            <RouteStop
              key={`${stop.stepNumber}-${stop.label}`}
              stop={stop}
              cardSize={420}
              onSelect={onStopSelect}
            />
          ))}
        </svg>
      </div>

      <div ref={infoBtnRef} className="infoButton">
        INFO
      </div>

      {/* progress HUD (bar + counter), follows the stage's fade in/out */}
      <div ref={hudRef} className="route-hud" aria-hidden="true">
        <div ref={hudCountRef} className="route-hud__count">
          <span ref={hudNumRef} className="route-hud__num">00</span>
          <span className="route-hud__of">/ {String(STOPS.length).padStart(2, '0')}</span>
          <span className="route-hud__label">
            <span ref={hudLabelRef}>Start</span>
          </span>
        </div>
        <div className="route-hud__bar">
          <i ref={hudBarRef} />
        </div>
      </div>

      {/* footer that slides up when the route ends */}
      <JourneyFooter
        ref={dockRef}
        onChat={onConnectClick}
        onBook={onBookClick}
        onReplay={handleReplay}
      />

      {/* <div ref={infoBoxRef} className="info">
        <p>
          How remains a moving POINT (along a path) so that it is always in the
          same place of viewport: move the container, the path.
          <br />
          <br />
          Resources: GSAP DrawSVG, MotionPath, ScrollTrigger
        </p>
      </div> */}
    </section>
  );
}