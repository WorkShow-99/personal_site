import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./Skills.css";

gsap.registerPlugin(ScrollTrigger);

type SkillLevel = "Advanced" | "Intermediate" | "Learning";

type Skill = {
  name: string;
  level: SkillLevel;
};

const skills: Skill[] = [
  // These are starter assignments. Adjust the levels to match your honest self-assessment.
  { name: "React", level: "Advanced" },
  { name: "JavaScript", level: "Advanced" },
  { name: "Python", level: "Advanced" },
  { name: "HTML5", level: "Advanced" },
  { name: "CSS3", level: "Advanced" },
  { name: "Git", level: "Advanced" },
  { name: "GitHub", level: "Advanced" },

  { name: "TypeScript", level: "Intermediate" },
  { name: "FastAPI", level: "Intermediate" },
  { name: "Django", level: "Intermediate" },
  { name: "Tailwind CSS", level: "Intermediate" },
  { name: "Redux Toolkit", level: "Intermediate" },
  { name: "PostgreSQL", level: "Intermediate" },
  { name: "Docker", level: "Intermediate" },
  { name: "GSAP", level: "Intermediate" },
  { name: "Arduino", level: "Intermediate" },
  { name: "ESP32", level: "Intermediate" },
  { name: "Raspberry Pi", level: "Intermediate" },

  { name: "Machine Learning", level: "Learning" },
  { name: "Computer Vision", level: "Learning" },
  { name: "YOLO", level: "Learning" },
  { name: "OpenCV", level: "Learning" },
  { name: "Cybersecurity", level: "Learning" },
  { name: "DevOps", level: "Learning" },
];

const levels: { name: SkillLevel; eyebrow: string; description: string }[] = [
  {
    name: "Advanced",
    eyebrow: "01 / CONFIDENTLY BUILDING",
    description: "Technologies I can comfortably use to build and ship real projects.",
  },
  {
    name: "Intermediate",
    eyebrow: "02 / GROWING IN PRACTICE",
    description: "Tools I use in projects while continuing to deepen my understanding.",
  },
  {
    name: "Learning",
    eyebrow: "03 / ALWAYS EXPLORING",
    description: "Areas I'm actively exploring through experiments and hands-on learning.",
  },
];

export default function Skills() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const headingRef = useRef<HTMLDivElement | null>(null);
  const resumeRef = useRef<HTMLDivElement | null>(null);
  const skillsRef = useRef<HTMLDivElement | null>(null);
  const [activeLevel, setActiveLevel] = useState<SkillLevel>("Advanced");
  const [isAnimating, setIsAnimating] = useState(false);

  const activeSkills = skills.filter((skill) => skill.level === activeLevel);
  const activeLevelInfo = levels.find((level) => level.name === activeLevel)!;

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.from(".skills-eyebrow, .skills-heading, .skills-intro", {
        y: 34,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: section,
          start: "top 78%",
          once: true,
        },
      });

      gsap.from(".skills-level-nav", {
        y: 22,
        opacity: 0,
        duration: 0.7,
        delay: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".skills-level-nav",
          start: "top 88%",
          once: true,
        },
      });

      gsap.from(".skills-resume", {
        y: 36,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: resumeRef.current,
          start: "top 88%",
          once: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const changeLevel = (level: SkillLevel) => {
    if (level === activeLevel || isAnimating) return;

    const container = skillsRef.current;
    if (!container) {
      setActiveLevel(level);
      return;
    }

    setIsAnimating(true);
    gsap.to(container, {
      opacity: 0,
      y: 10,
      duration: 0.18,
      ease: "power1.out",
      onComplete: () => {
        setActiveLevel(level);
        requestAnimationFrame(() => {
          const items = container.querySelectorAll(".skill-pill");
          gsap.fromTo(
            container,
            { opacity: 0, y: 8 },
            {
              opacity: 1,
              y: 0,
              duration: 0.25,
              ease: "power2.out",
              onComplete: () => setIsAnimating(false),
            },
          );
          gsap.fromTo(
            items,
            { opacity: 0, y: 12 },
            {
              opacity: 1,
              y: 0,
              duration: 0.35,
              stagger: 0.045,
              ease: "power2.out",
            },
          );
        });
      },
    });
  };

  return (
    <section className="skills-section" id="skills" ref={sectionRef}>
      <div className="skills-shell">
        <div className="skills-topline">
          <span className="skills-eyebrow">CAPABILITIES / 02</span>
          <span className="skills-topline-note">A work in progress, by design.</span>
        </div>

        <div className="skills-heading-wrap" ref={headingRef}>
          <h2 className="skills-heading">
            MY TOOLKIT<span>.</span>
            <br />
            MY WAY OF BUILDING.
          </h2>
          <p className="skills-intro">
            Different technologies, different challenges, one curious mind.
            Here's what I bring to the table.
          </p>
        </div>

        <div className="skills-level-nav" role="tablist" aria-label="Skill proficiency levels">
          {levels.map((level, index) => (
            <button
              className={`skills-level-tab ${activeLevel === level.name ? "is-active" : ""}`}
              key={level.name}
              type="button"
              role="tab"
              aria-selected={activeLevel === level.name}
              aria-controls="skills-panel"
              onClick={() => changeLevel(level.name)}
            >
              <span className="skills-tab-number">0{index + 1}</span>
              <span>{level.name}</span>
              {/* <span className="skills-tab-arrow" aria-hidden="true">↗</span> */}
            </button>
          ))}
        </div>

        <div className="skills-panel" id="skills-panel" role="tabpanel">
          <div className="skills-panel-heading">
            <div>
              <span className="skills-panel-eyebrow">{activeLevelInfo.eyebrow}</span>
              <h3>{activeLevel.toUpperCase()}<span>.</span></h3>
            </div>
            <p>{activeLevelInfo.description}</p>
          </div>

          <div className="skills-pills" ref={skillsRef} aria-live="polite">
            {activeSkills.length > 0 ? (
              activeSkills.map((skill) => (
                <span className="skill-pill" key={skill.name}>
                  {skill.name}
                  {/* <span className="skill-pill-mark" aria-hidden="true">↗</span> */}
                </span>
              ))
            ) : (
              <p className="skills-empty">Add your skills for this level in skillsData.ts.</p>
            )}
          </div>
        </div>

        <div className="skills-bottomline">
          <span>CURIOUS BY NATURE. BUILT THROUGH PRACTICE.</span>
          <span>SCROLL TO EXPLORE <b>↓</b></span>
        </div>

        <div className="skills-resume" ref={resumeRef}>
          <div className="resume-copy">
            <span className="resume-eyebrow">THE BIGGER PICTURE / PDF</span>
            <h3>Want the<br /><em>complete picture?</em></h3>
            <p>
              Explore my experience, selected projects, education, and the
              technologies behind the things I build.
            </p>
          </div>

          <div className="resume-actions">
            <a
              className="resume-button resume-button-primary"
              href="./resume.pdf"
              download="./resume.pdf"
            >
              DOWNLOAD RESUME <span aria-hidden="true">↗</span>
            </a>
            <a
              className="resume-button resume-button-secondary"
              href="https://drive.google.com/file/d/1SO-uCp3F0rCKC3ngMMmcFb2aAYSCZMma/view?usp=sharing"
              target="_blank"
              rel="noreferrer"
            >
              VIEW RESUME <span aria-hidden="true">↗</span>
            </a>
            <span className="resume-file-note">PDF DOCUMENT </span>
          </div>
        </div>
      </div>
    </section>
  );
}



// import { useCallback, useLayoutEffect, useRef, useState, type TouchEvent } from "react";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";
// import SkillLevelNavigation from "./SkillLevelNavigation";
// import SkillPills from "./SkillPills";
// import ResumeDownload from "./ResumeDownload";
// import { RESUME, SKILL_LEVELS } from "./skillsData";
// import "./Skills.css";

// gsap.registerPlugin(ScrollTrigger);

// const prefersReducedMotion = () =>
//   typeof window !== "undefined" &&
//   window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// interface SkillsProps {
//   id?: string;
// }

// export default function Skills({ id = "skills" }: SkillsProps) {
//   const rootRef = useRef<HTMLElement>(null);

//   // `selected` = tab the visitor clicked (updates instantly)
//   // `shown`    = panel on screen (updates after the old pills animate out)
//   const [selected, setSelected] = useState(0);
//   const [shown, setShown] = useState(0);
//   const shownRef = useRef(0);
//   const outTween = useRef<gsap.core.Tween | null>(null);
//   const introTween = useRef<gsap.core.Tween | null>(null);
//   const firstShow = useRef(true);
//   const touchX = useRef<number | null>(null);

//   const panelPills = (index: number) =>
//     rootRef.current?.querySelectorAll<HTMLElement>(
//       `[data-level="${SKILL_LEVELS[index].id}"] .skills-pill`
//     ) ?? [];

//   /* ------------------ switching slides: old out, new in ------------------ */
//   const go = useCallback(
//     (index: number) => {
//       const next = (index + SKILL_LEVELS.length) % SKILL_LEVELS.length;
//       if (next === selected && next === shownRef.current) return;
//       setSelected(next);

//       if (prefersReducedMotion()) {
//         shownRef.current = next;
//         setShown(next);
//         return;
//       }

//       // a fast second click cancels the unfinished animation cleanly
//       outTween.current?.kill();
//       introTween.current?.kill();

//       const current = panelPills(shownRef.current);

//       if (next === shownRef.current) {
//         // clicked back to the panel that was still fading out: bring it back
//         gsap.to(current, { opacity: 1, y: 0, duration: 0.3, stagger: 0.02, overwrite: true });
//         return;
//       }

//       outTween.current = gsap.to(current, {
//         opacity: 0,
//         y: -14,
//         duration: 0.25,
//         stagger: 0.02,
//         ease: "power2.in",
//         onComplete: () => {
//           shownRef.current = next;
//           setShown(next);
//         },
//       });
//     },
//     [selected]
//   );

//   // new panel's pills stagger in (runs before paint, so there's no flash)
//   useLayoutEffect(() => {
//     if (firstShow.current) {
//       firstShow.current = false;
//       return;
//     }
//     if (prefersReducedMotion()) return;
//     const level = SKILL_LEVELS[shown];
//     const root = rootRef.current;
//     if (!root) return;
//     const panel = root.querySelector(`[data-level="${level.id}"]`);
//     if (!panel) return;

//     gsap.fromTo(
//       panel.querySelectorAll(".skills-panel__head > *"),
//       { opacity: 0, y: 14 },
//       { opacity: 1, y: 0, duration: 0.45, stagger: 0.06, ease: "power3.out", clearProps: "transform" }
//     );
//     gsap.fromTo(
//       panel.querySelectorAll(".skills-pill"),
//       { opacity: 0, y: 26 },
//       {
//         opacity: 1,
//         y: 0,
//         duration: 0.55,
//         stagger: 0.045,
//         ease: "power3.out",
//         clearProps: "transform",
//       }
//     );
//   }, [shown]);

//   /* --------------------------- scroll-in intro --------------------------- */
//   useLayoutEffect(() => {
//     const root = rootRef.current;
//     if (!root) return;

//     const ctx = gsap.context(() => {
//       const mm = gsap.matchMedia();
//       mm.add("(prefers-reduced-motion: no-preference)", () => {
//         const q = <T extends HTMLElement>(sel: string) => gsap.utils.toArray<T>(sel, root);

//         // label + the thin rule that grows out of it
//         gsap
//           .timeline({
//             scrollTrigger: { trigger: ".skills-top", start: "top 85%", toggleActions: "play none none none" },
//           })
//           .from(".skills-label", { y: 14, opacity: 0, duration: 0.6, ease: "power3.out" })
//           .from(".skills-top__rule", { scaleX: 0, transformOrigin: "left center", duration: 1, ease: "power3.inOut" }, 0.1);

//         // heading lines rise through masks
//         gsap.from(q(".skills-heading__line > span"), {
//           yPercent: 110,
//           duration: 1,
//           stagger: 0.12,
//           ease: "power4.out",
//           scrollTrigger: { trigger: ".skills-heading", start: "top 85%", toggleActions: "play none none none" },
//         });

//         gsap.from(".skills-intro", {
//           y: 24,
//           opacity: 0,
//           duration: 0.8,
//           delay: 0.3,
//           ease: "power3.out",
//           scrollTrigger: { trigger: ".skills-heading", start: "top 80%", toggleActions: "play none none none" },
//         });

//         // tabs, one after another, with the rule drawing across
//         gsap
//           .timeline({
//             scrollTrigger: { trigger: ".skills-nav", start: "top 90%", toggleActions: "play none none none" },
//           })
//           .from(q(".skills-tab"), { y: 24, opacity: 0, duration: 0.6, stagger: 0.1, ease: "power3.out" })
//           .from(".skills-nav__indicator", { opacity: 0, duration: 0.4 }, 0.3);

//         // first panel's pills
//         introTween.current = gsap.from(panelPills(0), {
//           y: 28,
//           opacity: 0,
//           duration: 0.6,
//           stagger: 0.05,
//           ease: "power3.out",
//           clearProps: "transform",
//           scrollTrigger: { trigger: ".skills-panels", start: "top 88%", toggleActions: "play none none none" },
//         });

//         // resume block
//         gsap
//           .timeline({
//             scrollTrigger: { trigger: ".skills-resume", start: "top 88%", toggleActions: "play none none none" },
//           })
//           .from(".skills-resume__title, .skills-resume__copy", { y: 24, opacity: 0, duration: 0.7, stagger: 0.1, ease: "power3.out" })
//           .from(q(".skills-btn"), { y: 20, opacity: 0, duration: 0.6, stagger: 0.1, ease: "back.out(1.8)" }, 0.25);
//       });
//     }, rootRef);

//     return () => ctx.revert();
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, []);

//   /* ------------------------ swipe to change slide ------------------------ */
//   const onTouchStart = (e: TouchEvent) => {
//     touchX.current = e.touches[0].clientX;
//   };
//   const onTouchEnd = (e: TouchEvent) => {
//     if (touchX.current === null) return;
//     const dx = e.changedTouches[0].clientX - touchX.current;
//     touchX.current = null;
//     if (Math.abs(dx) > 60) go(selected + (dx < 0 ? 1 : -1));
//   };

//   return (
//     <section ref={rootRef} id={id} className="skills" aria-labelledby="skills-title">
//       <div className="skills__inner">
//         <div className="skills-top">
//           <span className="skills-label">Capabilities</span>
//           <span className="skills-top__rule" aria-hidden="true" />
//         </div>

//         <div className="skills-head">
//           <h2 id="skills-title" className="skills-heading">
//             <span className="skills-heading__line">
//               <span>We&apos;ve got</span>
//             </span>
//             <span className="skills-heading__line">
//               <span>
//                 range<em>.</em>
//               </span>
//             </span>
//           </h2>

//           <p className="skills-intro">
//             Different technologies, different challenges, one curious mind.
//             Here&apos;s what I bring to the table.
//           </p>
//         </div>

//         <SkillLevelNavigation levels={SKILL_LEVELS} selected={selected} onSelect={go} />

//         <div className="skills-panels" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
//           {SKILL_LEVELS.map((level, i) => (
//             <SkillPills key={level.id} level={level} active={i === shown} />
//           ))}
//         </div>

//         <ResumeDownload href={RESUME.href} downloadName={RESUME.downloadName} />
//       </div>
//     </section>
//   );
// }






// import { useLayoutEffect, useRef } from "react";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";

// import SkillLevelCard from "./SkillLevelCard";
// import ResumeDownload from "./ResumeDownload";
// import { RESUME, SKILL_LEVELS } from "./skillsData";

// import "./Skills.css";

// gsap.registerPlugin(ScrollTrigger);

// interface SkillsProps {
//   id?: string;
// }

// export default function Skills({ id = "skills" }: SkillsProps) {
//   const rootRef = useRef<HTMLElement>(null);

//   useLayoutEffect(() => {
//     const root = rootRef.current;
//     if (!root) return;

//     const ctx = gsap.context(() => {
//       const mm = gsap.matchMedia();

//       mm.add("(prefers-reduced-motion: no-preference)", () => {
//         const cards = gsap.utils.toArray<HTMLElement>(
//           ".skills-level-card"
//         );

//         // Stack and pin each card in document order.
//         cards.forEach((card) => {
//           ScrollTrigger.create({
//             trigger: card,
//             start: "top top+=190",
//             end: () => `+=${window.innerHeight * 2.75}`,
//             pin: true,
//             pinSpacing: false,
//             anticipatePin: 1,
//             invalidateOnRefresh: true,
//           });

//           // Animate the card's inner content, not the pinned card itself.
//           const content = card.querySelector(
//             ".skills-level-card__content"
//           );

//           if (content) {
//             gsap.from(content, {
//               y: 45,
//               opacity: 0,
//               duration: 0.7,
//               ease: "power3.out",
//               scrollTrigger: {
//                 trigger: card,
//                 start: "top 85%",
//                 toggleActions: "play none none reverse",
//               },
//             });
//           }
//         });

//         // Animate heading
//         gsap.from(".skills-heading__line > span", {
//           yPercent: 110,
//           opacity: 0,
//           duration: 1,
//           stagger: 0.12,
//           ease: "power4.out",
//           scrollTrigger: {
//             trigger: ".skills-heading",
//             start: "top 85%",
//           },
//         });

//         // Resume section appears after the stacked cards.
//         gsap.from(".skills-resume", {
//           y: 60,
//           opacity: 0,
//           duration: 0.8,
//           ease: "power3.out",
//           scrollTrigger: {
//             trigger: ".skills-resume",
//             start: "top 90%",
//           },
//         });

//         return () => {
//           // GSAP context cleanup handles these triggers.
//         };
//       });
//     }, root);

//     return () => ctx.revert();
//   }, []);

//   return (
//     <section
//       ref={rootRef}
//       id={id}
//       className="skills"
//       aria-labelledby="skills-title"
//     >
//       <div className="skills__inner">
//         <div className="skills-top">
//           <span className="skills-label">Capabilities</span>
//           <span className="skills-top__rule" />
//         </div>

//         <div className="skills-head">
//           <h2 id="skills-title" className="skills-heading">
//             <span className="skills-heading__line">
//               <span>What I</span>
//             </span>
//             <span className="skills-heading__line">
//               <span>
//                 bring<em>.</em>
//               </span>
//             </span>
//           </h2>

//           <p className="skills-intro">
//             Different technologies, different challenges,
//             one curious mind. Here's what I bring to the table.
//           </p>
//         </div>

//         <div className="skills-levels">
//           {SKILL_LEVELS.map((level, index) => (
//             <SkillLevelCard
//               key={level.id}
//               level={level}
//               number={index + 1}
//             />
//           ))}
//         </div>

//         <ResumeDownload
//           href={RESUME.href}
//           downloadName={RESUME.downloadName}
//         />
//       </div>
//     </section>
//   );
// }
