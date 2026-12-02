import { ArrowUpRight } from "lucide-react";
import "./SkillsCard.css";


type Skill = {
  name: string;
  color: string;
};

type SkillsCardProps = {
  title?: string;
  skills?: Skill[];
  onClick?: () => void;
};

const defaultSkills: Skill[] = [
  { name: "Python", color: "#f4f4f4" },
  { name: "React.js", color: "#d7f500" },
  { name: "Django / FastAPI", color: "#d7f500" },
  { name: "Node.js", color: "#f4e83b" },
  { name: "ML & AI", color: "#c8f58c" },
  { name: "IoT & Robotics", color: "#f4f4f4" },
];

export default function SkillsCard({
  title = "Skills",
  skills = defaultSkills,
  onClick,
}: SkillsCardProps) {
  return (
    <article className="skills-card">
      <button
        type="button"
        className="skills-card-arrow"
        aria-label={`Explore ${title}`}
        onClick={onClick}
      >
        <ArrowUpRight size={27} strokeWidth={1.8} />
      </button>

      <div className="skills-card-heading">
        <span className="skills-status-dot" />
        <h2>{title}</h2>
      </div>

      <ul className="skills-list">
        {skills.map((skill) => (
          <li className="skills-item" key={skill.name}>
            <span
              className="skills-item-dot"
              style={{ "--skill-color": skill.color } as React.CSSProperties}
            />
            <span className="skills-item-name">{skill.name}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}