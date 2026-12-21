import type { Project } from "../types/project";
import interactiveResumeImg from "../assets/projects/preview_interactive-resume.webp";
import meditrackImg from "../assets/projects/preview_meditrack.webp";
import artPortfolioImg from "../assets/projects/preview_art-portfolio.webp";

export const projects: Project[] = [
  {
    id: "project-1",
    slug: "art-portfolio",
    tech: [
      {
        category: "Frontend",
        items: [
          "React 19 + Vite 7",
          "Tailwind CSS",
          "React Router v7",
          "Framer Motion",
          "@dnd-kit (drag & drop)",
          "React Helmet Async",
          "Lucide React",
        ],
      },
      {
        category: "Backend & Services",
        items: [
          "Supabase (PostgreSQL, Auth, Storage)",
          "Row Level Security (RLS)",
          "EmailJS",
          "Vercel Web Analytics",
        ],
      },
    ],
    liveUrl: "https://claudiapopescuart.com",
    githubUrl: "https://github.com/saftaclaudia/art-portfolio",
    image: artPortfolioImg,
  },

  {
    id: "project-2",
    slug: "interactive-resume",
    tech: [
      {
        category: "Tech Stack",
        items: [
          "JavaScript (ES6+)",
          "HTML5",
          "CSS3",
          "IntersectionObserver API",
        ],
      },
    ],
    liveUrl: "https://interactive-resume-ochre.vercel.app/",
    githubUrl: "https://github.com/saftaclaudia/interactive-resume",
    image: interactiveResumeImg,
  },
  {
    id: "project-3",
    slug: "meditrack",
    tech: [
      {
        category: "Frontend",
        items: [
          "React 19 + TypeScript",
          "Vite 7",
          "Redux Toolkit",
          "Zustand",
          "Axios",
          "Tailwind CSS",
          "React Router v7",
          "Lucide React",
          "Recharts",
          "i18next + react-i18next",
          "@react-oauth/google",
          "date-fns",
        ],
      },
      {
        category: "Backend",
        items: [
          "Node.js + Express 4",
          "MongoDB + Mongoose 8",
          "JSON Web Tokens (JWT)",
          "bcryptjs",
          "nodemailer",
          "google-auth-library",
          "node-cron",
          "express-rate-limit",
          "express-validator",
          "dotenv",
          "cors",
        ],
      },
    ],
    liveUrl: "https://meditrack-app-six.vercel.app",
    githubUrl: "https://github.com/saftaclaudia/meditrack-app",
    image: meditrackImg,
  },
];
