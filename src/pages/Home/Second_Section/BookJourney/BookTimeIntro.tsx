import { Fragment, useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./BookTimeIntro.css";

gsap.registerPlugin(ScrollTrigger);

const MARQUEE_ITEMS = [
  "TIME",
  "BOOK",
  "HELLO",
  "μπισκοτο",
  "ψωμι",
  "ψιχουλα",
  "BIKE RIDE",
  "BOOK",
  "HELLO",
  "μπισκοτο",
  "ψωμι",
  "ψιχουλα",
  "cramble",
  "EXPLORER",
  "BIKE ",
  "μπισκοτο",
  "ψωμι",
  "ψιχουλα",
];

const COPY =
  "And we can go out, hang out, talk, explore, or just do something interesting together.";
const WORDS = COPY.split(" ");

/**
 * Pills are little stickers that pop in over the text.
 * `word` = index of the word they attach to (see WORDS above),
 * `rotate` = final tilt in degrees, `dy` = vertical offset in word-heights.
 */
const PILLS = [
  { label: "Bike rides", word: 4, rotate: -8, dy: -0.55 },
  { label: "Chess, anyone?", word: 8, rotate: 6, dy: 0.6 },
  { label: "Coffee? Always.", word: 13, rotate: -5, dy: -0.5 },
];

// timing inside the master timeline (1 unit = 1 "scroll beat", scrubbed)
const HIGHLIGHT_DUR = 1;
const COPY_START = 1.1;
const WORD_STAGGER = 0.12;
const WORD_DUR = 1;

export default function BookTimeIntro() {
  const introRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const introEl = introRef.current;
    if (!introEl) return;

    const ctx = gsap.context(() => {
      const heading = introEl.querySelector<HTMLElement>("h2");
      const highlight = introEl.querySelector<HTMLElement>("h2 span");
      const copyEl = introEl.querySelector<HTMLElement>(".intro-copy");
      const marqueeWrap = introEl.querySelector<HTMLElement>(".wrapper");
      const words = gsap.utils.toArray<HTMLElement>(".wave-word", introEl);
      const pills = gsap.utils.toArray<HTMLElement>(".wave-pill", introEl);
      if (!heading || !highlight || !copyEl) return;

      // Colours come from CSS variables so you restyle in CSS, not here.
      const cs = getComputedStyle(copyEl);
      const read = (name: string, fallback: string) =>
        cs.getPropertyValue(name).trim() || fallback;
      const colors = {
        hot: read("--wave-hot", "#ff4d12"),
        deep: read("--wave-deep", "#5a1a08"),
        final: read("--wave-final", cs.color),
      };

      // Pills are absolutely positioned, so measure the word they belong to.
      const placePills = () => {
        pills.forEach((pill, i) => {
          const cfg = PILLS[i];
          const w = words[cfg.word];
          if (!w) return;
          gsap.set(pill, {
            left: w.offsetLeft + w.offsetWidth / 2,
            top: w.offsetTop + w.offsetHeight * (0.5 + cfg.dy),
          });
        });
      };

      // ---- Marquee (your original logic, now returns its tween) ----------
      function initMarquee(boxWidth: number, time: number) {
        const boxElement = gsap.utils.toArray<HTMLElement>(".box", introEl!);
        const boxLength = boxElement.length;
        if (!boxLength) return null;

        const wrapperWidth = boxWidth * boxLength;
        const windowWidth = window.innerWidth;
        const parentEl = boxElement[0].parentElement as HTMLElement | null;
        if (parentEl) gsap.set(parentEl, { left: `${-boxWidth}px` });

        gsap.set(boxElement, {
          width: `${boxWidth}px`,
          x: (i: number) => i * boxWidth,
        });

        return gsap.to(boxElement, {
          duration: time,
          ease: "none",
          x: `-=${wrapperWidth}`,
          modifiers: {
            x: gsap.utils.unitize((x: string) => {
              const currentX = parseFloat(x) || 0;
              return (
                (((currentX + windowWidth + boxWidth) % wrapperWidth) +
                  wrapperWidth) %
                wrapperWidth
              );
            }),
          },
          repeat: -1,
        });
      }
      const marquee = initMarquee(190, 27);

      // ---- Breakpoints + reduced motion in ONE matchMedia ---------------
      const mm = gsap.matchMedia();
    //   mm.add(
    //     {
    //       desktop: "(min-width: 901px)",
    //       reduce: "(prefers-reduced-motion: reduce)",
    //     },

    mm.add(
  {
    desktop: "(min-width: 901px)",
    mobile: "(max-width: 900px)",        // <-- add this line
    reduce: "(prefers-reduced-motion: reduce)",
  },
        (c) => {
          const { desktop, reduce } = c.conditions as {
            desktop: boolean;
            reduce: boolean;
          };

          gsap.set(pills, { xPercent: -50, yPercent: -50 });
          placePills();
          ScrollTrigger.addEventListener("refresh", placePills);
          const cleanups: Array<() => void> = [
            () => ScrollTrigger.removeEventListener("refresh", placePills),
          ];

          // Reduced motion: show the finished state, no scrubbing / pinning.
          if (reduce) {
            gsap.set(highlight, { backgroundSize: "100% 100%" });
            gsap.set(words, { color: colors.final });
            pills.forEach((p, i) =>
              gsap.set(p, { scale: 1, opacity: 1, rotation: PILLS[i].rotate })
            );
            marquee?.pause();
            cleanups.push(() => marquee?.play());
            return () => cleanups.forEach((fn) => fn());
          }

          // 1) MASTER TIMELINE — pinned, scrubbed.
          //    highlight fill -> word colour wave -> pills pop in -> short hold
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: introEl,
              start: desktop ? "top 15%" : "top 18%",
              end: () =>
                `+=${
                  desktop
                    ? Math.max(4200, window.innerHeight * 3.6)
                    : Math.max(2600, window.innerHeight * 2.4)
                }`,
              scrub: 1,
              pin: introEl,
              pinSpacing: true,
              invalidateOnRefresh: true,
            },
          });

          tl.fromTo(
            highlight,
            { backgroundSize: "0% 100%" },
            { backgroundSize: "100% 100%", duration: HIGHLIGHT_DUR, ease: "none" }
          );

          words.forEach((word, i) => {
            const at = COPY_START + i * WORD_STAGGER;
            // colour travels: dim -> hot orange -> deep brown -> final
            tl.to(
              word,
              {
                keyframes: [
                  { color: colors.hot, duration: WORD_DUR * 0.35 },
                  { color: colors.deep, duration: WORD_DUR * 0.3 },
                  { color: colors.final, duration: WORD_DUR * 0.35 },
                ],
                easeEach: "none",
              },
              at
            );
            // each word also settles up into place
            tl.fromTo(
              word,
              { y: 14 },
              { y: 0, duration: 0.5, ease: "power2.out" },
              at
            );
          });

          pills.forEach((pill, i) => {
            const cfg = PILLS[i];
            tl.fromTo(
              pill,
              { scale: 0, opacity: 0, rotation: cfg.rotate - 22 },
              {
                scale: 1,
                opacity: 1,
                rotation: cfg.rotate,
                duration: 0.5,
                ease: "back.out(2.4)",
              },
              COPY_START + cfg.word * WORD_STAGGER + 0.35
            );
          });

          // hold the finished sentence on screen for a beat before unpinning
          tl.to({}, { duration: 0.5 });

          // 2) Entrance for heading + marquee (plays once on arrival, not scrubbed)
          gsap.fromTo(
            heading,
            { yPercent: 40, opacity: 0 },
            {
              yPercent: 0,
              opacity: 1,
              duration: 1.1,
              ease: "power4.out",
              scrollTrigger: {
                trigger: introEl,
                start: "top 80%",
                toggleActions: "play none none reverse",
              },
            }
          );

          // 3) Marquee reacts to scroll speed: speeds up and skews, then settles
          if (marquee && marqueeWrap) {
            const skewTo = gsap.quickTo(marqueeWrap, "skewX", {
              duration: 0.5,
              ease: "power3",
            });
            const settle = gsap
              .delayedCall(0.15, () => {
                skewTo(0);
                gsap.to(marquee, {
                  timeScale: 1,
                  duration: 0.8,
                  ease: "power2.out",
                  overwrite: true,
                });
              })
              .pause();

            ScrollTrigger.create({
              start: 0,
              end: "max",
              onUpdate: (self) => {
                const v = self.getVelocity();
                skewTo(gsap.utils.clamp(-8, 8, -v / 350));
                marquee.timeScale(gsap.utils.clamp(1, 8, 1 + Math.abs(v) / 400));
                settle.restart(true);
              },
            });

            cleanups.push(() => {
              settle.kill();
              marquee.timeScale(1);
              gsap.set(marqueeWrap, { clearProps: "skewX" });
            });
          }

          return () => cleanups.forEach((fn) => fn());
        }
      );

      return () => mm.revert();
    }, introRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={introRef} className="book-time-intro">
      <h2>
        YOU CAN <span>BOOK MY TIME.</span>
      </h2>

      <p className="intro-copy">
        {WORDS.map((word, i) => (
          <Fragment key={i}>
            {i > 0 && " "}
            <span className="wave-word">{word}</span>
          </Fragment>
        ))}
        {PILLS.map((pill) => (
          <span key={pill.label} className="wave-pill" aria-hidden="true">
            {pill.label}
          </span>
        ))}
      </p>

      <div className="wrapper">
        <div className="boxes">
          {MARQUEE_ITEMS.map((item, idx) => (
            <div className="box" key={idx}>
              {item}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
