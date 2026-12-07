// // import { useLayoutEffect, useRef } from "react";
// // import gsap from "gsap";
// // import { ScrollTrigger } from "gsap/ScrollTrigger";
// // import { aboutData as d } from "./aboutData";
// // import "./About.css";

// // gsap.registerPlugin(ScrollTrigger);

// // export default function About() {
// //   const root = useRef<HTMLElement>(null);

// //   useLayoutEffect(() => {
// //     const mm = gsap.matchMedia();

// //     // Only set up motion when the user hasn't asked to reduce it.
// //     mm.add("(prefers-reduced-motion: no-preference)", () => {
// //       const ctx = gsap.context(() => {
// //         const tl = gsap.timeline({
// //           defaults: { ease: "power3.out" },
// //           scrollTrigger: {
// //             trigger: root.current,
// //             start: "top 70%",
// //             toggleActions: "play none none reverse",
// //           },
// //         });

// //         tl.from(".about__line-inner", { yPercent: 40, opacity: 0, duration: 0.9, stagger: 0.12 })
// //           .from(".about__main img", { x: -80, scale: 0.94, opacity: 0, duration: 1.1 }, "-=0.5")
// //           .from(".about__bend", { strokeDashoffset: 1, duration: 1.6, ease: "power2.inOut" }, "<")
// //           .from(".about__highlight", { y: 16, opacity: 0, duration: 0.6, stagger: 0.1 }, "-=0.8")
// //           .from(".about__reveal", { y: 24, opacity: 0, duration: 0.7, stagger: 0.1 }, "-=0.5")
// //           .from(".about__second img", { y: 40, opacity: 0, duration: 0.9 }, "-=0.6")
// //           .from(".about__third img", { y: 40, opacity: 0, duration: 0.9 }, "-=0.7")
// //           .from(".about__closing > *", { y: 20, opacity: 0, duration: 0.7, stagger: 0.12 }, "-=0.4");
// //       }, root);

// //       return () => ctx.revert();
// //     });

// //     return () => mm.revert();
// //   }, []);

// //   const img = (k: keyof typeof d.images) => {
// //     const i = d.images[k];
// //     return (
// //       <img src={i.src} alt={i.alt} width={i.width} height={i.height} loading="lazy" decoding="async" />
// //     );
// //   };

// //   return (
// //     <section ref={root} id="about" className="about" aria-labelledby="about-heading">
// //       {/* Decorative flowing line connecting the composition */}
// //       <svg className="about__flow" viewBox="0 0 1200 900" preserveAspectRatio="none" aria-hidden="true">
// //         <path
// //           className="about__bend"
// //           pathLength={1}
// //           d="M-20 620 C 260 420, 420 820, 640 560 S 1000 300, 1220 460"
// //         />
// //       </svg>

// //       <div className="about__grid">
// //         <h2 id="about-heading" className="about__headline">
// //           {d.headline.map((line) => (
// //             <span className="about__line" key={line}>
// //               <span className="about__line-inner">{line}</span>
// //             </span>
// //           ))}
// //         </h2>

// //         <figure className="about__main">{img("main")}</figure>

// //         <ul className="about__highlights">
// //           {d.highlights.map((h) => (
// //             <li className="about__highlight" key={h.title}>
// //               <strong>{h.title}</strong>
// //               <span>{h.detail}</span>
// //             </li>
// //           ))}
// //         </ul>

// //         <div className="about__intro">
// //           <h3 className="about__name about__reveal">{d.name}</h3>
// //           <p className="about__role about__reveal">{d.role}</p>
// //           {d.intro.map((p) => (
// //             <p className="about__para about__reveal" key={p.slice(0, 24)}>
// //               {p}
// //             </p>
// //           ))}
// //         </div>

// //         <figure className="about__second">{img("second")}</figure>
// //         <figure className="about__third">{img("third")}</figure>

// //         <div className="about__closing">
// //           <p>{d.closing}</p>
// //           <a href={d.cta.href}>{d.cta.label}</a>
// //         </div>
// //       </div>
// //     </section>
// //   );
// // }


// import { useLayoutEffect, useRef } from "react";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";
// import { aboutData as d } from "./aboutData";
// import "./About.css";

// gsap.registerPlugin(ScrollTrigger);

// export default function About() {
//   const root = useRef<HTMLElement>(null);

//   useLayoutEffect(() => {
//     const mm = gsap.matchMedia();

//     // Only set up motion when the user hasn't asked to reduce it.
//     mm.add("(prefers-reduced-motion: no-preference)", () => {
//       const ctx = gsap.context(() => {
//         const tl = gsap.timeline({
//           defaults: { ease: "power3.out" },
//           scrollTrigger: {
//             trigger: root.current,
//             start: "top 70%",
//             toggleActions: "play none none reverse",
//           },
//         });

//         tl.from(".about__line-inner", { yPercent: 40, opacity: 0, duration: 0.9, stagger: 0.12 })
//           .from(".about__main img", { x: -80, scale: 0.94, opacity: 0, duration: 1.1 }, "-=0.5")
//           .from(".about__highlight", { y: 16, opacity: 0, duration: 0.6, stagger: 0.1 }, "-=0.8")
//           .from(".about__reveal", { y: 24, opacity: 0, duration: 0.7, stagger: 0.1 }, "-=0.5")
//           .from(".about__second img", { y: 40, opacity: 0, duration: 0.9 }, "-=0.6")
//           .from(".about__third img", { y: 40, opacity: 0, duration: 0.9 }, "-=0.7")
//           .from(".about__closing > *", { y: 20, opacity: 0, duration: 0.7, stagger: 0.12 }, "-=0.4");

//         // Line draws from the very top of the section to its bottom, tied to scroll.
//         const path = root.current?.querySelector<SVGPathElement>(".about__bend");
//         if (path) {
//           const len = path.getTotalLength();
//           gsap.set(path, { strokeDasharray: `${len} ${len}`, strokeDashoffset: len });
//           gsap.to(path, {
//             strokeDashoffset: 0,
//             ease: "none",
//             scrollTrigger: {
//               trigger: root.current,
//               start: "top top",
//               end: "bottom bottom",
//               scrub: 0.5,
//               invalidateOnRefresh: true,
//             },
//           });
//         }
//       }, root);

//       return () => ctx.revert();
//     });

//     return () => mm.revert();
//   }, []);

//   const img = (k: keyof typeof d.images) => {
//     const i = d.images[k];
//     return (
//       <img src={i.src} alt={i.alt} width={i.width} height={i.height} loading="lazy" decoding="async" />
//     );
//   };

//   return (
//     <section ref={root} id="about" className="about" aria-labelledby="about-heading">
//       {/* Decorative line, drawn as the section scrolls */}
//       <svg className="about__flow" viewBox="0 0 1316 1046" preserveAspectRatio="none" aria-hidden="true">
//         <path
//           className="about__bend"
//           d="M1312.9 2.61883C1312.9 2.46035 1283.23 2.33069 1234.97 3.13076C1209.69 3.54997 1196.05 11.7443 1179.02 24.0567C1154.43 41.8363 1137.4 62.7732 1126.89 76.0749C1108.11 99.8277 1100.66 121.713 1095.09 144.85C1090.75 162.879 1096.03 179.679 1109.19 200.449C1119.34 216.465 1140.24 241.091 1152.38 257.409C1169.01 279.769 1174.57 293.699 1179.24 306.939C1183.85 320.037 1185.22 341.706 1185.96 367.29C1186.5 385.838 1181.24 400.25 1175.59 413.716C1169.96 427.133 1160.07 439.293 1149.5 451.808C1138.58 464.736 1117.35 480.639 1091.87 498.553C1073.45 511.507 1055.98 518.769 1032.91 526.919C1018.75 531.921 998.806 536.243 970.76 539.27C942.714 542.297 906.965 543.274 883.357 543.053C859.748 542.833 849.363 541.385 835.693 538.186C805.143 531.038 775.651 518.734 754.055 507.331C728.659 493.92 715.865 475.063 705.473 459.907C694.935 444.538 694.371 413.973 695.934 390.449C696.499 381.931 703.246 375.198 709.167 369.011C721.418 356.211 743.271 356.291 763.951 357.788C784.322 359.262 798.494 377.711 812.758 395.04C824.216 408.959 828.61 427.146 833.05 455.271C838.573 490.249 833.567 519.445 831.422 531.27C827.309 553.938 815.817 571.151 790.84 597.198C783.718 604.625 776.295 609.43 741.547 618.664C706.799 627.897 644.466 640.919 599.72 653.154C554.973 665.39 529.701 676.445 500.803 693.431C471.904 710.418 440.146 733.001 418.445 750.065C396.743 767.129 386.06 777.989 377.681 787.571C369.301 797.153 363.547 805.128 355.76 821.278C347.972 837.427 338.324 861.511 331.47 881.921C319.394 917.881 327.644 937.584 311.291 954.503C294.938 971.423 280.709 980.282 250.192 990.473C223.496 998.352 174.039 1011.73 128.665 1021.48C83.2908 1031.24 43.4984 1036.98 2.50031 1042.89"
//         />
//       </svg>

//       <div className="about__grid">
//         <h2 id="about-heading" className="about__headline">
//           {d.headline.map((line) => (
//             <span className="about__line" key={line}>
//               <span className="about__line-inner">{line}</span>
//             </span>
//           ))}
//         </h2>

//         <figure className="about__main">{img("main")}</figure>

//         <ul className="about__highlights">
//           {d.highlights.map((h) => (
//             <li className="about__highlight" key={h.title}>
//               <strong>{h.title}</strong>
//               <span>{h.detail}</span>
//             </li>
//           ))}
//         </ul>

//         <div className="about__intro">
//           <h3 className="about__name about__reveal">{d.name}</h3>
//           <p className="about__role about__reveal">{d.role}</p>
//           {d.intro.map((p) => (
//             <p className="about__para about__reveal" key={p.slice(0, 24)}>
//               {p}
//             </p>
//           ))}
//         </div>

//         <figure className="about__second">{img("second")}</figure>
//         <figure className="about__third">{img("third")}</figure>

//         <div className="about__closing">
//           <p>{d.closing}</p>
//           <a href={d.cta.href}>{d.cta.label}</a>
//         </div>
//       </div>
//     </section>
//   );
// }



import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { aboutData as d } from "./aboutData";
import "./About.css";

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();

    // Only set up motion when the user hasn't asked to reduce it.
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        const tl = gsap.timeline({
          defaults: { ease: "power3.out" },
          scrollTrigger: {
            trigger: root.current,
            start: "top 70%",
            toggleActions: "play none none reverse",
          },
        });

        tl.from(".about__line-inner", { yPercent: 40, opacity: 0, duration: 0.9, stagger: 0.12 })
          .from(".about__main img", { x: -80, scale: 0.94, opacity: 0, duration: 1.1 }, "-=0.5")
          .from(".about__highlight", { y: 16, opacity: 0, duration: 0.6, stagger: 0.1 }, "-=0.8")
          .from(".about__reveal", { y: 24, opacity: 0, duration: 0.7, stagger: 0.1 }, "-=0.5")
          .from(".about__second img", { y: 40, opacity: 0, duration: 0.9 }, "-=0.6")
          .from(".about__third img", { y: 40, opacity: 0, duration: 0.9 }, "-=0.7")
          .from(".about__closing > *", { y: 20, opacity: 0, duration: 0.7, stagger: 0.12 }, "-=0.4");
      }, root);

      return () => ctx.revert();
    });

    // The line keeps its natural proportions everywhere. Desktop: it spans the whole
    // section and draws from the section's top to its bottom. Small screens: it is a
    // full-width sketch behind the main character and draws as it scrolls past.
    const line = gsap.matchMedia();
    const draw = (trigger: Element | null, start: string, end: string) => {
      const path = root.current?.querySelector<SVGPathElement>(".about__bend");
      if (!path || !trigger) return;
      const len = path.getTotalLength();
      gsap.set(path, { strokeDasharray: `${len} ${len}`, strokeDashoffset: len });
      gsap.to(path, {
        strokeDashoffset: 0,
        ease: "none",
        scrollTrigger: { trigger, start, end, scrub: 0.5, invalidateOnRefresh: true },
      });
      return () => gsap.set(path, { clearProps: "strokeDasharray,strokeDashoffset" });
    };
    line.add(
      {
        desktop: "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        small: "(max-width: 1023px) and (prefers-reduced-motion: no-preference)",
      },
      (c) =>
        c.conditions?.desktop
          ? draw(root.current, "top top", "bottom bottom")
          : draw(root.current?.querySelector(".about__flow") ?? null, "top 85%", "bottom 35%")
    );

    return () => {
      mm.revert();
      line.revert();
    };
  }, []);

  const img = (k: keyof typeof d.images) => {
    const i = d.images[k];
    return (
      <img src={i.src} alt={i.alt} width={i.width} height={i.height} loading="lazy" decoding="async" />
    );
  };

  return (
    <section ref={root} id="about" className="about" aria-labelledby="about-heading">
      {/* Decorative line, drawn as the section scrolls */}
      <svg className="about__flow" viewBox="0 0 1316 1046" preserveAspectRatio="none" aria-hidden="true">
        <path
          className="about__bend"
          d="M1312.9 2.61883C1312.9 2.46035 1283.23 2.33069 1234.97 3.13076C1209.69 3.54997 1196.05 11.7443 1179.02 24.0567C1154.43 41.8363 1137.4 62.7732 1126.89 76.0749C1108.11 99.8277 1100.66 121.713 1095.09 144.85C1090.75 162.879 1096.03 179.679 1109.19 200.449C1119.34 216.465 1140.24 241.091 1152.38 257.409C1169.01 279.769 1174.57 293.699 1179.24 306.939C1183.85 320.037 1185.22 341.706 1185.96 367.29C1186.5 385.838 1181.24 400.25 1175.59 413.716C1169.96 427.133 1160.07 439.293 1149.5 451.808C1138.58 464.736 1117.35 480.639 1091.87 498.553C1073.45 511.507 1055.98 518.769 1032.91 526.919C1018.75 531.921 998.806 536.243 970.76 539.27C942.714 542.297 906.965 543.274 883.357 543.053C859.748 542.833 849.363 541.385 835.693 538.186C805.143 531.038 775.651 518.734 754.055 507.331C728.659 493.92 715.865 475.063 705.473 459.907C694.935 444.538 694.371 413.973 695.934 390.449C696.499 381.931 703.246 375.198 709.167 369.011C721.418 356.211 743.271 356.291 763.951 357.788C784.322 359.262 798.494 377.711 812.758 395.04C824.216 408.959 828.61 427.146 833.05 455.271C838.573 490.249 833.567 519.445 831.422 531.27C827.309 553.938 815.817 571.151 790.84 597.198C783.718 604.625 776.295 609.43 741.547 618.664C706.799 627.897 644.466 640.919 599.72 653.154C554.973 665.39 529.701 676.445 500.803 693.431C471.904 710.418 440.146 733.001 418.445 750.065C396.743 767.129 386.06 777.989 377.681 787.571C369.301 797.153 363.547 805.128 355.76 821.278C347.972 837.427 338.324 861.511 331.47 881.921C319.394 917.881 327.644 937.584 311.291 954.503C294.938 971.423 280.709 980.282 250.192 990.473C223.496 998.352 174.039 1011.73 128.665 1021.48C83.2908 1031.24 43.4984 1036.98 2.50031 1042.89"
        />
      </svg>

      <div className="about__grid">
        <h2 id="about-heading" className="about__headline">
          {d.headline.map((line) => (
            <span className="about__line" key={line}>
              <span className="about__line-inner">{line}</span>
            </span>
          ))}
        </h2>

        <figure className="about__main">{img("main")}</figure>

        <ul className="about__highlights">
          {d.highlights.map((h) => (
            <li className="about__highlight" key={h.title}>
              <strong>{h.title}</strong>
              <span>{h.detail}</span>
            </li>
          ))}
        </ul>

        <div className="about__intro">
          <h3 className="about__name about__reveal">{d.name}</h3>
          <p className="about__role about__reveal">{d.role}</p>
          {d.intro.map((p) => (
            <p className="about__para about__reveal" key={p.slice(0, 24)}>
              {p}
            </p>
          ))}
        </div>

        <figure className="about__second">{img("second")}</figure>
        <figure className="about__third">{img("third")}</figure>

        <div className="about__closing">
          <p>{d.closing}</p>
          <a href={d.cta.href}>{d.cta.label}</a>
        </div>
      </div>
    </section>
  );
}