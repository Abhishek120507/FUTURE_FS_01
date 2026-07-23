import type { SkillCategory } from "./types";

export const skillCategories: SkillCategory[] = [
  {
    category: "Languages",
    skills: [
      { name: "C++", level: 85 },
      { name: "Python", level: 90 },
      { name: "Java", level: 55 },
    ],
  },
  {
    category: "Web & Full Stack",
    skills: [
      { name: "HTML/CSS", level: 80 },
      { name: "JavaScript", level: 70 },
      { name: "React", level: 65 },
      { name: "Node.js", level: 45 },
      { name: "Tailwind CSS", level: 75 },
      { name: "REST APIs", level: 70 },
    ],
  },
  {
    category: "Tools & Platforms",
    skills: [
      { name: "Git & GitHub", level: 80 },
      { name: "VS Code", level: 85 },
      { name: "MongoDB", level: 40 },
    ],
  },
  {
    category: "Core Concepts",
    skills: [
      { name: "Data Structures & Algorithms", level: 70 },
      { name: "Problem Solving", level: 75 },
      { name: "AI/ML Fundamentals", level: 55 },
    ],
  },
];
