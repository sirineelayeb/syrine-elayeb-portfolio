export type ProjectKey =
  | "nawat"
  | "haultrack"
  | "aiRobotHealth"
  | "elearning"
  | "miniAI";

export interface Project {
  slug: string;

  key: ProjectKey;

  category: string;

  technologies: string[];

  featured: boolean;

  github?: string;

  demo?: string;

  demoLabel?: string;

  image?: string;

  video?: string;

  screenshots?: {
    src: string;
  }[];
}
export const projects: Project[] = [
  {
    slug: "mini-ai-chatbot",
    key: "miniAI",
    category: "Full-Stack · Generative AI",
    technologies: [
      "React 19",
      "Vite",
      "TypeScript",
      "NestJS",
      "Node.js",
      "Google Gemini API",
      "Axios",
      "REST API",
    ],
    image: "/images/projects/mini-ai/mini-ai.png",
    github: "https://github.com/sirineelayeb/MiniAI",
    demo: "https://mini-ai-flax.vercel.app/",
    demoLabel: "View App",
    featured: true,
  },
  {
    slug: "nawat",
    key: "nawat",
    category: "Full-Stack",
    technologies: [
      "React Native",
      "Expo",
      "NestJS",
      "PostgreSQL",
      "Prisma",
      "Redis",
    ],
    image: "/images/projects/nawat/nawat-dashboard.png",
    featured: true,
  },

  {
    slug: "haultrack",
    key: "haultrack",
    category: "Full-Stack · AI · IoT",
    technologies: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "Redis",
      "MQTT",
      "YOLOv8",
      "EasyOCR",
    ],
    image: "/images/projects/haultrack/haultrack.png",
    demo: "https://fleet-management-frontend-ebon.vercel.app/login",
    demoLabel: "View App",
    video:
      "https://drive.google.com/file/d/19ouWj-QKd9vGoYsW1U8h2x-EBHpxukT0/view?usp=sharing",
    featured: true,
  },

  {
    slug: "ai-robot-health-monitoring",
    key: "aiRobotHealth",
    category: "AI & IoT",
    technologies: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Vite",
      "Node.js",
      "Express",
      "MongoDB",
      "Python",
      "XGBoost",
      "scikit-learn",
      "MQTT",
      "Socket.io",
      "Docker",
    ],
    image:
      "/images/projects/ai-robot-health-monitoring/alerts-maintenance-engineer.png",
    screenshots: [
      {
        src: "/images/projects/ai-robot-health-monitoring/admin-dashboard.png",
      },
      {
        src: "/images/projects/ai-robot-health-monitoring/engineer-management.png",
      },
    ],
    github: "https://github.com/sirineelayeb/ai-robot-health-monitoring.git",
    featured: true,
  },

  {
    slug: "elearning-platform",
    key: "elearning",
    category: "Full-Stack",
    technologies: [
      "Angular",
      "TypeScript",
      "Spring Boot",
      "Java",
      "MySQL",
      "REST API",
      "JWT",
      "Maven",
    ],
    image: "/images/projects/elearning-platform/1.png",
    screenshots: [
      { src: "/images/projects/elearning-platform/2.png" },
      { src: "/images/projects/elearning-platform/4.png" },
      { src: "/images/projects/elearning-platform/3.png" },
    ],
    github: "https://github.com/sirineelayeb/E-Learning-Platform-Project",
    featured: true,
  },
];
