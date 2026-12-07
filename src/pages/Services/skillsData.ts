// // Edit this file to add, remove, or reassign skills.
// // The levels below are starter suggestions, not verified ratings.
// // Change each level to match your own experience.

// export type SkillLevel = "Advanced" | "Intermediate" | "Learning";

// export type Skill = {
//   name: string;
//   level: SkillLevel;
// };

// export const skills: Skill[] = [
//   { name: "React", level: "Advanced" },
//   { name: "JavaScript", level: "Advanced" },
//   { name: "Python", level: "Advanced" },
//   { name: "HTML5", level: "Advanced" },
//   { name: "CSS3", level: "Advanced" },
//   { name: "Git", level: "Advanced" },
//   { name: "GitHub", level: "Advanced" },

//   { name: "TypeScript", level: "Intermediate" },
//   { name: "FastAPI", level: "Intermediate" },
//   { name: "Django", level: "Intermediate" },
//   { name: "Tailwind CSS", level: "Intermediate" },
//   { name: "Redux Toolkit", level: "Intermediate" },
//   { name: "PostgreSQL", level: "Intermediate" },
//   { name: "Docker", level: "Intermediate" },
//   { name: "GSAP", level: "Intermediate" },
//   { name: "Arduino", level: "Intermediate" },
//   { name: "ESP32", level: "Intermediate" },
//   { name: "Raspberry Pi", level: "Intermediate" },

//   { name: "Machine Learning", level: "Learning" },
//   { name: "Computer Vision", level: "Learning" },
//   { name: "YOLO", level: "Learning" },
//   { name: "OpenCV", level: "Learning" },
//   { name: "Cybersecurity", level: "Learning" },
//   { name: "DevOps", level: "Learning" },
// ];




/**
 * All skill content lives here, so you can change levels or add/remove
 * technologies without touching any UI code.
 *
 * NOTE: the assignments below are ILLUSTRATIVE. Move skills between levels
 * (or add new ones) to reflect where you really are.
 */

export type SkillLevelId = "advanced" | "intermediate" | "learning";

export interface SkillLevel {
  id: SkillLevelId;
  /** Full label shown in the slide navigation. */
  label: string;
  /** Shorter label used on narrow screens. */
  shortLabel: string;
  /** Small line shown above the pills. */
  blurb: string;
  skills: string[];
  discription?: string;
}

export const SKILL_LEVELS: SkillLevel[] = [
  {
    id: "advanced",
    label: "Advanced",
    shortLabel: "Advanced",
    blurb: "What I reach for first.",
    skills: [
      "React",
      "JavaScript",
      "Python",
      "HTML5",
      "CSS3",
      "Git",
      "GitHub",
      "REST APIs",
      "Arduino",
    ],
  },
  {
    id: "intermediate",
    label: "Intermediate",
    shortLabel: "Intermediate",
    blurb: "Comfortable, and still growing.",
    skills: [
      "TypeScript",
      "FastAPI",
      "Django",
      "PostgreSQL",
      "Redux Toolkit",
      "Tailwind CSS",
      "GSAP",
      "Docker",
      "OpenCV",
      "Raspberry Pi",
      "ESP32",
    ],
  },
  {
    id: "learning",
    label: "Currently learning",
    shortLabel: "Learning",
    blurb: "Actively exploring right now.",
    skills: [
      "Machine Learning",
      "Computer Vision",
      "Cybersecurity",
      "Advanced FastAPI",
      "AI Integration",
      "DevOps",
    ],
  },
];

export const RESUME = {
  href: "/resume.pdf", // file lives at public/resume.pdf
  downloadName: "Pritam-Kumar-Resume.pdf",
};

