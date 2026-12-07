import type { SkillLevel } from "./skillsData";
import SkillPills from "./SkillPills";

interface Props {
  level: SkillLevel;
  number: number;
}

export default function SkillLevelCard({ level, number }: Props) {
  return (
    <article className="skills-level-card">
      <div className="skills-level-card__top">
        <span className="skills-level-card__number">
          {String(number).padStart(2, "0")}
        </span>

        <span className="skills-level-card__tag">
          {level.label}
        </span>
      </div>

      <div className="skills-level-card__content">
        <div className="skills-panel__head">
          <h3 className="skills-panel__title">
            {level.label}
          </h3>

          <p className="skills-panel__blurb">
            {level.discription}
          </p>
        </div>

        <SkillPills level={level} active />
      </div>
    </article>
  );
}