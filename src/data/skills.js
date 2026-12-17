import { FaReact, FaNodeJs, FaGitAlt, FaHtml5, FaCss3Alt, FaBootstrap, FaRobot } from "react-icons/fa";
import {
  SiNextdotjs,
  SiTailwindcss,
  SiJavascript,
  SiMongodb,
  SiFirebase,
  SiExpress,
  SiVercel,
  SiNetlify,
  SiDaisyui,
  SiReactrouter,
  SiStripe,
  SiPostman,
  SiJsonwebtokens,
  SiOpenai,
  SiAnthropic,
  SiGithubcopilot,
  SiTypescript,
  SiPython,
  SiPostgresql,
} from "react-icons/si";
import { TbApi, TbBrandVscode, TbDatabase, TbRoute, TbSparkles, TbSql, TbTerminal2 } from "react-icons/tb";
import { FiCpu, FiLayers, FiLock, FiShield, FiZap } from "react-icons/fi";

export const skillCategories = ["All", "Frontend", "Backend", "Database & Auth", "AI Tools", "Tools", "Strengthening"];

export const skills = [
  // Frontend
  { title: "HTML5", category: "Frontend", icon: FaHtml5, color: "#e34f26" },
  { title: "CSS3", category: "Frontend", icon: FaCss3Alt, color: "#1572b6" },
  { title: "JavaScript (ES6+)", category: "Frontend", icon: SiJavascript, color: "#facc15" },
  { title: "DOM Manipulation", category: "Frontend", icon: FiLayers, color: "#a78bfa" },
  { title: "Async JS (Promises/Fetch)", category: "Frontend", icon: FiZap, color: "#f59e0b" },
  { title: "React", category: "Frontend", icon: FaReact, color: "#38bdf8" },
  { title: "Next.js", category: "Frontend", icon: SiNextdotjs, color: "currentColor" },
  { title: "React Router", category: "Frontend", icon: SiReactrouter, color: "#f44250" },
  { title: "Tailwind CSS", category: "Frontend", icon: SiTailwindcss, color: "#22d3ee" },
  { title: "DaisyUI", category: "Frontend", icon: SiDaisyui, color: "#5eead4" },
  { title: "HeroUI", category: "Frontend", icon: TbSparkles, color: "#7c5cff" },
  { title: "Bootstrap", category: "Frontend", icon: FaBootstrap, color: "#a855f7" },
  { title: "Responsive Design", category: "Frontend", icon: FiLayers, color: "#34d399" },

  // Backend
  { title: "Node.js", category: "Backend", icon: FaNodeJs, color: "#22c55e" },
  { title: "Express.js", category: "Backend", icon: SiExpress, color: "currentColor" },
  { title: "REST APIs", category: "Backend", icon: TbApi, color: "#60a5fa" },

  // Database & Auth
  { title: "MongoDB (Aggregation)", category: "Database & Auth", icon: SiMongodb, color: "#4ade80" },
  { title: "Firebase", category: "Database & Auth", icon: SiFirebase, color: "#fb923c" },
  { title: "Stripe (Test Mode)", category: "Database & Auth", icon: SiStripe, color: "#8b5cf6" },
  { title: "JWT / Custom Auth", category: "Database & Auth", icon: SiJsonwebtokens, color: "#f43f5e" },
  { title: "bcrypt & Protected Routes", category: "Database & Auth", icon: FiShield, color: "#10b981" },
  { title: "Role-Based Access", category: "Database & Auth", icon: FiLock, color: "#f97316" },
  { title: "Better Auth", category: "Database & Auth", icon: FiShield, color: "#818cf8" },
  { title: "Firebase Auth", category: "Database & Auth", icon: SiFirebase, color: "#fbbf24" },

  // AI Tools
  { title: "Codex", category: "AI Tools", icon: SiOpenai, color: "#10b981" },
  { title: "OpenCode", category: "AI Tools", icon: TbTerminal2, color: "#7c5cff" },
  { title: "OpenRouter", category: "AI Tools", icon: TbRoute, color: "#38bdf8" },
  { title: "Omniroute", category: "AI Tools", icon: TbRoute, color: "#f472b6" },
  { title: "Claude Code", category: "AI Tools", icon: SiAnthropic, color: "#d97706" },
  { title: "AI Agents", category: "AI Tools", icon: FaRobot, color: "#22d3ee" },
  { title: "VS Code Agent", category: "AI Tools", icon: TbBrandVscode, color: "#3b82f6" },
  { title: "Anti-Gravity", category: "AI Tools", icon: FiCpu, color: "#a78bfa" },
  { title: "AI-Assisted Workflow", category: "AI Tools", icon: TbSparkles, color: "#f59e0b" },
];

// Deployment/workflow tools.
export const tools = [
  { title: "Git & GitHub", category: "Tools", icon: FaGitAlt, color: "#f97316" },
  { title: "Vercel", category: "Tools", icon: SiVercel, color: "currentColor" },
  { title: "Netlify", category: "Tools", icon: SiNetlify, color: "#2dd4bf" },
  { title: "Postman", category: "Tools", icon: SiPostman, color: "#ff6c37" },
  { title: "VS Code", category: "Tools", icon: TbBrandVscode, color: "#3b82f6" },
  { title: "ChatGPT", category: "Tools", icon: SiOpenai, color: "#10b981" },
  { title: "Claude", category: "Tools", icon: SiAnthropic, color: "#d97706" },
  { title: "Copilot", category: "Tools", icon: SiGithubcopilot, color: "currentColor" },
  { title: "Cursor", category: "Tools", icon: FiCpu, color: "#7c5cff" },
];

export const strengthening = [
  { title: "TypeScript", category: "Strengthening", icon: SiTypescript, color: "#3178c6" },
  { title: "Python Fundamentals", category: "Strengthening", icon: SiPython, color: "#facc15" },
  { title: "PostgreSQL", category: "Strengthening", icon: SiPostgresql, color: "#60a5fa" },
  { title: "SQL", category: "Strengthening", icon: TbSql, color: "#94a3b8" },
];

export const allSkills = [...skills, ...tools, ...strengthening];
