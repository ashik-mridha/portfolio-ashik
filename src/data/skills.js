import { FaReact, FaNodeJs, FaGitAlt } from "react-icons/fa";
import {
  SiNextdotjs,
  SiTailwindcss,
  SiJavascript,
  SiMongodb,
  SiFirebase,
  SiExpress,
  SiVercel,
  SiNetlify,
} from "react-icons/si";

export const skillCategories = ["All", "Frontend", "Backend", "Database & Auth", "Tools"];

export const skills = [
  { title: "React", category: "Frontend", icon: FaReact, color: "#38bdf8" },
  { title: "Next.js", category: "Frontend", icon: SiNextdotjs, color: "currentColor" },
  { title: "JavaScript", category: "Frontend", icon: SiJavascript, color: "#facc15" },
  { title: "Tailwind CSS", category: "Frontend", icon: SiTailwindcss, color: "#22d3ee" },
  { title: "Node.js", category: "Backend", icon: FaNodeJs, color: "#22c55e" },
  { title: "Express.js", category: "Backend", icon: SiExpress, color: "currentColor" },
  { title: "MongoDB", category: "Database & Auth", icon: SiMongodb, color: "#4ade80" },
  { title: "Firebase", category: "Database & Auth", icon: SiFirebase, color: "#fb923c" },
];

// Deployment/workflow tools listed in the Core Expertise copy.
export const tools = [
  { title: "Git & GitHub", category: "Tools", icon: FaGitAlt, color: "#f97316" },
  { title: "Vercel", category: "Tools", icon: SiVercel, color: "currentColor" },
  { title: "Netlify", category: "Tools", icon: SiNetlify, color: "#2dd4bf" },
];

export const allSkills = [...skills, ...tools];
