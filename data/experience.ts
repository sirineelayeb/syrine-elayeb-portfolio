export interface ExperienceItem {
  key:
    | "isimaTeaching"
    | "quetraTechHaulTrack"
    | "quetraTechRoboHealth"
    | "leaderPos";
  company: string;
  role: string;
  period: string;
  technologies: string[];
}

export const experience: ExperienceItem[] = [
  {
    key: "isimaTeaching",
    company: "ISIMA Mahdia",
    role: "Part-Time Web Development Instructor",
    period: "Sep 2026 – Dec 2026",
    technologies: [
      "React.js",
      "JavaScript",
      "Vite",
      "React Router",
      "Git",
      "GitHub",
    ],
  },
  {
    key: "quetraTechHaulTrack",
    company: "QuetraTech",
    role: "Full-Stack Engineer Intern",
    period: "Feb 2026 – Jun 2026",
    technologies: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "Redis",
      "MQTT",
      "YOLOv8",
      "EasyOCR",
    ],
  },
  {
    key: "quetraTechRoboHealth",
    company: "QuetraTech",
    role: "Full-Stack Developer Intern",
    period: "Jan 2026 – Feb 2026",
    technologies: ["React", "Node.js", "MQTT", "Docker", "Python", "XGBoost"],
  },
  {
    key: "leaderPos",
    company: "LeaderPos",
    role: "Full-Stack Developer Intern",
    period: "Feb 2024 – May 2024",
    technologies: ["Angular", "Spring Boot", "Java", "MySQL"],
  },
];
