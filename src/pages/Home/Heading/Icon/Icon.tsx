
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./Icon.css";
import myImage from '../../../../../public/images/boy.png';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function Icon() {
  const iconRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!iconRef.current) return;

    gsap.to(iconRef.current, {
      rotationY: 360+180,

      ease: "power2.inOut",
      scrollTrigger: {
        trigger: ".home-page",
        start: "top top",
        end: "bottom bottom",
        scrub: 1.2,
        // snap: {
        //   snapTo: (progress: number) => {
        //     const angle = progress * 360;
        //     const snappedAngle = Math.round(angle / 90) * 90;

        //     return snappedAngle / 360;
        //   },
        //   duration: 0.35,
        //   ease: "power2.out",
        // },
      },
      onComplete: () => {
        if (iconRef.current) {
          gsap.set(iconRef.current, { rotationY: 0 });
        }
      },
    });
  });

//   useGSAP(() => {
//   if (!iconRef.current) return;

//   const cube = iconRef.current;
//   let currentRotation = 0;

//   const rotationTween = gsap.to(cube, {
//     rotationY: 360,
//     ease: "none",
//     scrollTrigger: {
//       trigger: ".home-page",
//       start: "top top",
//       end: "bottom bottom",
//       scrub: 1.2,
//       onUpdate: (self) => {
//         currentRotation = self.progress * 360;
//       },
//     },
//   });

//   ScrollTrigger.create({
//     trigger: ".home-page",
//     start: "top top",
//     end: "bottom bottom",
//     onUpdate: (self) => {
//       currentRotation = self.progress * 360;
//     },
//     onScrubComplete: () => {
//       const nearestFace =
//         Math.round(currentRotation / 90) * 90;

//       gsap.to(cube, {
//         rotationY: nearestFace,
//         duration: 0.35,
//         ease: "power2.out",
//         overwrite: true,
//       });
//     },
//   });

//   return () => {
//     rotationTween.scrollTrigger?.kill();
//   };
// });



  return (
    <div className="icon-container">
      <div ref={iconRef} className="icon-cube">
        <div className="cube-face cube-front  bg-slate-400" style={{
        backgroundImage: `url(${myImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
       
      }}></div>
       <div className="cube-face cube-right bg-slate-200">
  <div className="flex items-center justify-center h-full w-full gap-1">
    {/* <span className="font-extrabold text-base -rotate-90"> */}
<span className="font-extrabold text-[clamp(9px,2.5vw,16px)] leading-none -rotate-90">      BOOK<sup>
<span className="text-xs">&reg;</span>  </sup>
    </span>

    
  </div>
</div>
        <div className="cube-face cube-back bg-slate-100" style={{
        backgroundImage: `url(${myImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
       
      }}></div>
        <div className="cube-face cube-left bg-slate">
              <span className="text-black font-medium text-center whitespace-nowrap text-[clamp(9px,2.8vw,18px)] leading-tight">
     <span className="font-extrabold"> My</span>
      <br />
      Time<sup><span className="text-[clamp(6px,1.5vw,12px)]">&reg;</span></sup>
    </span>
        </div>
      </div>
    </div>
  );
}
