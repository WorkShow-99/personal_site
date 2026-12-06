
// import { useEffect, type ReactNode } from "react";
// import Lenis from "lenis";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";
// import "lenis/dist/lenis.css";

// gsap.registerPlugin(ScrollTrigger);

// type SmoothScrollProps = {
//   children: ReactNode;
// };

// export default function SmoothScroll({
//   children,
// }: SmoothScrollProps) {
//   useEffect(() => {
//     const lenis = new Lenis({
//       lerp: 0.09,
//       smoothWheel: true,
//       wheelMultiplier: 0.5,
//     });

//     const updateScroll = () => {
//       ScrollTrigger.update();
//     };

//     const updateLenis = (time: number) => {
//       lenis.raf(time * 500);
//     };

//     lenis.on("scroll", updateScroll);
//     gsap.ticker.add(updateLenis);
//     gsap.ticker.lagSmoothing(0);

//     return () => {
//       lenis.off("scroll", updateScroll);
//       gsap.ticker.remove(updateLenis);
//       lenis.destroy();
//     };
//   }, []);

//   return <>{children}</>;
// }




import { useEffect, type ReactNode } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "lenis/dist/lenis.css";

gsap.registerPlugin(ScrollTrigger);

type SmoothScrollProps = {
  children: ReactNode;
};

export default function SmoothScroll({
  children,
}: SmoothScrollProps) {
  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      const lenis = new Lenis({
        lerp: 0.09,
        smoothWheel: true,
        wheelMultiplier: 0.5,
      });

      const updateLenis = (time: number) => {
        lenis.raf(time * 1000);
      };

      lenis.on("scroll", ScrollTrigger.update);

      gsap.ticker.add(updateLenis);
      gsap.ticker.lagSmoothing(0);

      return () => {
        lenis.off("scroll", ScrollTrigger.update);
        gsap.ticker.remove(updateLenis);
        lenis.destroy();
      };
    });

    return () => {
      mm.revert();
    };
  }, []);

  return <>{children}</>;
}
