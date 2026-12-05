import { useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./BookTimeIntro.css";

gsap.registerPlugin(ScrollTrigger);

const SCRAMBLE_CHARS =
  "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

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

function randomChar() {
  return SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
}

function renderScrambledWord(targetWord: string, progress: number) {
  const clamped = Math.max(0, Math.min(1, progress));
  const revealCount = Math.floor(clamped * targetWord.length);
  let out = "";

  for (let i = 0; i < targetWord.length; i++) {
    const ch = targetWord[i];
    if (clamped >= 1 || i < revealCount || !/[a-zA-Z0-9]/.test(ch)) {
      out += ch;
    } else {
      out += randomChar();
    }
  }

  return out;
}

export default function BookTimeIntro() {
  const introRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const introEl = introRef.current;
    if (!introEl) return;

    const ctx = gsap.context(() => {
      const highlightSpan = introEl.querySelector<HTMLElement>("h2 span");
      const copyEl = introEl.querySelector<HTMLParagraphElement>("p.intro-copy");

      if (highlightSpan) {
        const mm = gsap.matchMedia();

        mm.add("(min-width: 901px)", () => {
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: introEl,
              start: "top 15%",
              end: () => `+=${Math.max(1500, window.innerHeight * 1.9)}`,
              scrub: 1,
              pin: introEl,
              pinSpacing: true,
              invalidateOnRefresh: true,
            },
          });

          tl.fromTo(
            highlightSpan,
            { backgroundSize: "0% 100%" },
            { backgroundSize: "100% 100%", duration: 1, ease: "none" }
          );
        });

        mm.add("(max-width: 900px)", () => {
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: introEl,
              start: "top 18%",
              end: () => `+=${Math.max(1100, window.innerHeight * 1.5)}`,
              scrub: 1,
              pin: introEl,
              pinSpacing: true,
              invalidateOnRefresh: true,
            },
          });

          tl.fromTo(
            highlightSpan,
            { backgroundSize: "0% 100%" },
            { backgroundSize: "100% 100%", duration: 1, ease: "none" }
          );
        });
      }

      if (copyEl) {
        const rawText = (copyEl.dataset.originalText || copyEl.textContent || "")
          .replace(/\s+/g, " ")
          .trim();
        copyEl.dataset.originalText = rawText;

        const words = rawText.split(" ");
        copyEl.innerHTML = words
          .map(
            (word, idx) =>
              `<span class="scramble-word" data-word="${word.replace(
                /"/g,
                "&quot;"
              )}">${
                idx > 0 ? " " : ""
              }<span class="scramble-word__inner">${word}</span></span>`
          )
          .join("");

        const wordInners = gsap.utils.toArray<HTMLElement>(
          ".scramble-word__inner",
          copyEl
        );

        wordInners.forEach((el) => {
          const targetWord = el.parentElement?.dataset.word || "";
          el.textContent = targetWord;
          gsap.set(el, { opacity: 0.25 });
        });

        const wordTl = gsap.timeline({
          scrollTrigger: {
            trigger: introEl,
            start: "top 85%",
            end: "bottom -5%",
            scrub: 0.8,
            invalidateOnRefresh: true,
          },
        });

        wordInners.forEach((el) => {
          const targetWord = el.parentElement?.dataset.word || "";
          const state = { progress: 0 };

          wordTl.to(state, {
            progress: 1,
            duration: 1,
            ease: "none",
            onUpdate: () => {
              const p = state.progress;
              if (p <= 0.01) {
                el.textContent = targetWord;
                gsap.set(el, { opacity: 0.55 });
              } else if (p >= 0.99) {
                el.textContent = targetWord;
                gsap.set(el, { opacity: 1 });
              } else {
                el.textContent = renderScrambledWord(targetWord, p);
                gsap.set(el, { opacity: 0.55 + p * 0.45 });
              }
            },
          });
        });
      }

      function initMarquee(boxWidth: number, time: number) {
        const boxElement = gsap.utils.toArray<HTMLElement>(".box", introEl);
        const boxLength = boxElement.length;
        if (!boxLength) return;

        const wrapperWidth = boxWidth * boxLength;
        const windowWidth = window.innerWidth;
        const parentEl = boxElement[0].parentElement as HTMLElement | null;

        if (parentEl) {
          gsap.set(parentEl, { left: `${-boxWidth}px` });
        }

        gsap.set(boxElement, {
          width: `${boxWidth}px`,
          x: (i: number) => i * boxWidth,
        });

        gsap.to(boxElement, {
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

      initMarquee(190, 27);
    }, introRef);

    return () => {
      const copyEl = introEl.querySelector<HTMLParagraphElement>("p.intro-copy");
      if (copyEl?.dataset.originalText) {
        copyEl.textContent = copyEl.dataset.originalText;
      }
      ctx.revert();
    };
  }, []);

  return (
    <div ref={introRef} className="book-time-intro">
      <h2>
        YOU CAN <span>BOOK MY TIME.</span>
      </h2>
      <p className="intro-copy">
        And we can go out, hang out, talk, explore,
        or just do something interesting together.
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