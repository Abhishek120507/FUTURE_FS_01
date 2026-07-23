import type { EducationEntry } from "./types";

export const educationData: EducationEntry[] = [
  {
    id: "college",
    institution: "B.Tech — Artificial Intelligence and Data Science",
    degree: "1st Year (2025–2026)",
    period: "2025 — Present",
    description:
      "Pursuing a Bachelor of Technology with a focus on Artificial Intelligence, Machine Learning, and Data Science. Building a strong foundation in both theoretical concepts and practical applications while developing full-stack development skills.",
    highlights: [
      "Specialization: AI & Data Science",
      "Exploring Full Stack Development alongside core curriculum",
      "Active in coding communities and hackathons",
    ],
    type: "college",
  },
  {
    id: "school",
    institution: "St. John's High School",
    degree: "Schooling — JEE Main Group (11th & 12th)",
    period: "2021 — 2025",
    description:
      "Completed schooling with the JEE Main preparation group, developing a strong foundation in Mathematics, Physics, and Chemistry. Discovered a passion for programming during this period.",
    highlights: [
      "JEE Main Group — Science Stream",
      "First exposure to programming (C++, Python)",
      "Participated in inter-school tech competitions",
    ],
    type: "school",
  },
];
