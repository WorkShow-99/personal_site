
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import "./TextScrollReveal.css";

gsap.registerPlugin(ScrollTrigger, SplitText);

const TextScrollReveal = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {

   
    const ctx = gsap.context(() => {
      const split = new SplitText(".reveal-text", {
        type: "chars",
        charsClass: "char",
      });

      const hiddenSplit = new SplitText(".anchor", {
        type: "chars",
        charsClass: "char",
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=2000",
          scrub: true,
          pin: true,

        },
      });

       const path = containerRef.current?.querySelector<SVGPathElement>(
  ".scroll-drawing-path"
);

if (path) {
  const length = path.getTotalLength();

  gsap.set(path, {
    strokeDasharray: length,
    strokeDashoffset: length+10,
  });

  tl.to(
    path,
    {
      strokeDashoffset: 0,
      duration: 2,
      ease: "none",
    },
    0
  );
}

      tl.set(
        ".anchor .char",
        {

          autoAlpha: 2,
          stagger: distributeByPosition({
            amount: 2,

            from: "left",

            ease: "power2.inOut",
          }),
        },
        0.1
      );

      tl.set(
        ".reveal-text .char",
        {

          autoAlpha: 1,
          stagger: distributeByPosition({
            amount: 1,
            from: "right",
            ease: "power2.inOut",
          }),
        },
        0.2
      );
// tl.to(
//   ".anchor .char",
//   {
//     autoAlpha: 0.12,
//     filter: "blur(8px)",
//     duration: 1,
//     stagger: {
//       each: 0.02,
//     },
//   },
//   0
// );

// tl.to(
//   ".reveal-text .char",
//   {
//     autoAlpha: 0.85,
//     filter: "blur(0px)",
//     duration: 1,
//     stagger: {
//       each: 0.02,
//     },
//   },
//   0
// );
      function distributeByPosition(vars: {
        amount?: number;
        each?: number;
        from?: number | "center" | "end" | "edges"|"right"|"left";
        base?: number;
        axis?: "x" | "y";
        ease?: string;
      }) {
        const ease = vars.ease && gsap.parseEase(vars.ease);
        const from = vars.from || 0;
        const base = vars.base || 0;
        const axis = vars.axis;

        const ratio = {
          center: 0.5,
          end: 1,
          edges: 0.5,
          right: 1,
          left: 0,
        }[from as "center" | "end" | "edges" | "right" | "left"] || 0;

        let distances: number[] & {
          max?: number;
          min?: number;
          v?: number;
          b?: number;
        };

        return (i: number, _target: Element, a: Element[]) => {
          const l = a.length;
          let originX: number;
          let originY: number;
          let x: number;
          let y: number;
          let d: number;
          let minX: number;
          let maxX: number;
          let minY: number;
          let maxY: number;
          let positions: { x: number; y: number }[];

          if (!distances) {
            distances = [] as typeof distances;

            minX = minY = Infinity;
            maxX = maxY = -Infinity;
            positions = [];

            for (let j = 0; j < l; j++) {
              const rect = a[j].getBoundingClientRect();

              x = (rect.left + rect.right) / 2;
              y = (rect.top + rect.bottom) / 2;

              minX = Math.min(minX, x);
              maxX = Math.max(maxX, x);
              minY = Math.min(minY, y);
              maxY = Math.max(maxY, y);

              positions[j] = { x, y };
            }

            originX = typeof from === "number"
              ? positions[from]?.x || 0
              : minX + (maxX - minX) * ratio;

            originY = typeof from === "number"
              ? positions[from]?.y || 0
              : minY + (maxY - minY) * ratio;

            maxX = 0;
            minX = Infinity;

            for (let j = 0; j < l; j++) {
              x = positions[j].x - originX;
              y = originY - positions[j].y;

              distances[j] = d = !axis
                ? Math.sqrt(x * x + y * y)
                : Math.abs(axis === "y" ? y : x);

              maxX = Math.max(maxX, d);
              minX = Math.min(minX, d);
            }

            const amount =
              (vars.amount || (vars.each || 0) * l || 0) *
              (from === "edges" ? -1 : 1);

            distances.max = maxX - minX;
            distances.min = minX;
            distances.v = amount;
            distances.b = amount < 0 ? base - amount : base;
          }

          const normalized =
            distances.max === 0
              ? 0
              : (distances[i] - distances.min!) / distances.max!;

          return (
            distances.b! +
            (ease ? ease(normalized) : normalized) * distances.v!
          );
        };
      }

      return () => {
        split.revert();
        hiddenSplit.revert();
      };
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      className="text-scroll-container align-middle align-items-center d-flex justify-content-center min-vh-100"
    >



        {/* SVG DRAWING */}
    <svg
      className="scroll-drawing"
      viewBox="0 0 1221 681"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        className="scroll-drawing-path"
    d="M2.5 2.5C2.56226 10.1929 7.81234 45.0679 20.0372 78.7357C30.3032 107.009 50.2943 126.86 60.4013 136.308C71.0076 146.223 81.5459 148.588 97.3193 150.565C128.638 154.491 142.138 147.465 175.509 130.246C185.075 125.311 192.325 119.295 205.249 107.886C218.172 96.4777 236.174 79.2894 250.84 66.6867C275.35 45.625 290.1 38.0936 299.734 36.9014C331.052 33.0254 347.905 40.8159 381.488 54.0657C393.682 58.8765 405.204 70.4684 419.048 85.2596C430.547 97.5449 436.265 112.295 440.335 131.297C445.865 157.118 442.566 175.312 440.635 183.381C437.136 197.995 431.258 210.826 423.758 222.618C410.895 242.843 408.55 237.304 395.888 237.304C366.203 237.304 308.909 234.496 288.071 237.304C276.962 238.801 308.798 229.917 241.734 249.461C219.42 255.964 205.321 256.884 196.416 255.518C184.265 253.654 174.466 241.479 163.274 236.393C159.244 234.562 154.827 232.611 150.343 230.731C122.316 218.981 119.407 204.811 107.4 188.262C94.1112 169.947 111.629 146.557 111.9 142.959C112.198 139.005 119.995 134.444 132.122 128.566C146.513 121.591 165.855 117.753 200.356 114.14C224.457 111.615 262.346 111.731 288.071 112.428C313.796 113.125 326.312 115.433 345.164 119.489C364.015 123.546 388.821 129.28 427.127 135.844C465.432 142.407 500.929 139.264 530.222 142.959C559.515 146.655 579.739 154.928 585.536 158.703C591.333 162.477 598.627 180.582 598.627 180.582C598.627 180.582 613.205 226.864 617.907 249.461C625.578 286.329 623.084 303.535 621.484 309.057C614.785 332.177 597.94 348.331 575.98 362.72C556.419 375.537 529.351 377.142 510.285 377.675C504.336 377.842 500.835 375.116 497.801 372.06C493.92 368.15 492.849 363.011 492.668 359.399C491.918 344.404 519.167 313.747 530.222 309.057C543.537 303.408 578.939 304.698 598.627 309.057C609.56 311.478 628.588 347.542 655.456 367.257C667.076 375.784 669.333 379.334 670.578 384.464C672.682 393.126 671.599 420.643 670.578 423.837C670.063 425.451 667.49 432.922 683.825 445.101C700.16 457.279 734.517 453.894 759.016 472.001C799.085 501.615 814.454 510.475 819.811 513.355C828.99 518.289 859.857 522.413 863.304 521.95C881.236 519.542 894.606 492.88 901.843 475.436C913.922 446.318 871.127 433.773 867.158 428.416C865.073 425.602 853.854 423.312 845.136 423.837C836.005 424.386 824.133 425.888 790.632 445.101C774.738 454.216 776.446 458.854 773.565 464.313C770.051 470.971 765.313 492.554 765.652 505.932C766.052 521.742 770.915 539.928 778.543 561.526C788.056 588.465 798.036 603.94 803.521 607.238C807.48 609.619 815.077 611.398 831.158 615.894C847.239 620.389 871.893 627.025 897.219 632.075C922.544 637.124 947.794 640.385 986.037 642.41C1024.28 644.435 1074.75 645.126 1106.96 646.56C1139.17 647.995 1151.59 650.153 1164.43 653.6C1177.26 657.047 1190.14 661.718 1205.18 668.709C1220.22 675.7 1235.48 694.355 1255.24 696.84C1275.01 699.325 1281.72 739.858 1313.5 739.498"
        stroke="#937F0E"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>



      <div className="text-scroll-wrapper self-center mx-auto">
        <p className="reveal-text display-3 text-[#f20d24] uppercase">
          I’m Pritam — a developer, creator, and curious mind who loves building things, exploring ideas, and meeting new people. Let’s connect, talk, grab a coffee, or explore something new together.
        </p>

        <p className="anchor display-3 uppercase ">
         I’m Pritam — a developer, creator, and curious mind who loves building things, exploring ideas, and meeting new people. Let’s connect, talk, grab a coffee, or explore something new together.
        </p>
      </div>
    </div>
  );
};

export default TextScrollReveal;
