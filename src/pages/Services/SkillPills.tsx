import type { SkillLevel } from "./skillsData";

interface Props {
  level: SkillLevel;
  /** true for the one panel currently on screen */
  active: boolean;
}

/**
 * One slide's worth of skills. ALL three panels are rendered into the same
 * grid cell, so the section is always as tall as the tallest panel (no layout
 * jump when switching). Inactive panels are hidden with visibility.
 */
export default function SkillPills({ level, active }: Props) {
  return (
    <div
      id={`skills-panel-${level.id}`}
      role="tabpanel"
      aria-labelledby={`skills-tab-${level.id}`}
      aria-hidden={!active}
      data-level={level.id}
      data-active={active}
      className="skills-panel"
    >
      <div className="skills-panel__head">
        <span className="skills-panel__title">{level.label} skills</span>
        <span className="skills-panel__blurb">{level.blurb}</span>
      </div>

      <ul className="skills-pills">
        {level.skills.map((skill) => (
          <li key={skill} className="skills-pill">
            {skill}
          </li>
        ))}
      </ul>
    </div>
  );
}
