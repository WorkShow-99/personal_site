import {
  useCallback,
  useLayoutEffect,
  useRef,
  type KeyboardEvent,
} from "react";
import gsap from "gsap";
import type { SkillLevel } from "./skillsData";

interface Props {
  levels: SkillLevel[];
  selected: number;
  onSelect: (index: number) => void;
}

/**
 * The three "slide" tabs. Accessible tablist (arrow keys, Home/End) with an
 * orange indicator line that glides to the active tab.
 */
export default function SkillLevelNavigation({ levels, selected, onSelect }: Props) {
  const listRef = useRef<HTMLDivElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const firstRun = useRef(true);

  const place = useCallback(
    (animate: boolean) => {
      const tab = tabRefs.current[selected];
      const ind = indicatorRef.current;
      if (!tab || !ind) return;
      const vars = { x: tab.offsetLeft, width: tab.offsetWidth };
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (animate && !reduce) {
        gsap.to(ind, { ...vars, duration: 0.55, ease: "power3.inOut", overwrite: true });
      } else {
        gsap.set(ind, vars);
      }
    },
    [selected]
  );

  useLayoutEffect(() => {
    place(!firstRun.current);
    firstRun.current = false;
  }, [place]);

  // keep the indicator aligned when the layout changes (resize, fonts loading)
  useLayoutEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const ro = new ResizeObserver(() => place(false));
    ro.observe(list);
    return () => ro.disconnect();
  }, [place]);

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const last = levels.length - 1;
    let next = -1;
    if (e.key === "ArrowRight") next = i === last ? 0 : i + 1;
    else if (e.key === "ArrowLeft") next = i === 0 ? last : i - 1;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = last;
    if (next < 0) return;
    e.preventDefault();
    onSelect(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <div
      ref={listRef}
      className="skills-nav"
      role="tablist"
      aria-label="Skill proficiency"
    >
      {levels.map((level, i) => {
        const active = i === selected;
        return (
          <button
            key={level.id}
            ref={(el) => {
              tabRefs.current[i] = el;
            }}
            id={`skills-tab-${level.id}`}
            role="tab"
            type="button"
            aria-selected={active}
            aria-controls={`skills-panel-${level.id}`}
            tabIndex={active ? 0 : -1}
            className={`skills-tab${active ? " is-active" : ""}`}
            onClick={() => onSelect(i)}
            onKeyDown={(e) => onKeyDown(e, i)}
          >
            {/* <span className="skills-tab__num">{String(i + 1).padStart(2, "0")}</span> */}
            <span className="skills-tab__label">
              <span className="skills-tab__full">{level.label}</span>
              <span className="skills-tab__short">{level.shortLabel}</span>
            </span>
            {/* <span cl assName="skills-tab__count">{String(level.skills.length).padStart(2, "0")}</span> */}
          </button>
        );
      })}
      <span ref={indicatorRef} className="skills-nav__indicator" aria-hidden="true" />
    </div>
  );
}