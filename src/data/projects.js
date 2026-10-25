import saveblood from "@/assets/projects/saveblood.webp";
import ideaVault from "@/assets/projects/idea-vault.webp";
import skilShaper from "@/assets/projects/skil-shaper.webp";
import keenKeepers from "@/assets/projects/keen-keepers.webp";
import digitool from "@/assets/projects/digitool.webp";
import shopsphere from "@/assets/projects/shopsphere.png";

/**
 * @typedef {Object} Project
 * @property {string} id
 * @property {string} title
 * @property {string} subtitle
 * @property {string} description
 * @property {import("next/image").StaticImageData} image
 * @property {string[]} tags
 * @property {string[]} features
 * @property {string} liveLink
 * @property {string} [githubLink]
 * @property {string} [serverLink]
 * @property {string} accent  Hex used for the card glow and OG image.
 */

/** @type {Project[]} */
export const projects = [
  {
    id: "1",
    title: "ShopSphere",
    subtitle: "A Full-Stack E-Commerce Platform",
    description:
      "A full-stack e-commerce platform with a product catalog, cart and wishlist, secure Stripe checkout, and separate customer and admin dashboards. Built with a React and Vite storefront, an Express and MongoDB API, and Better Auth for email and Google sign-in with role-based access.",
    image: shopsphere,
    tags: ["React", "Vite", "Node.js", "Express.js", "MongoDB", "Tailwind", "Better Auth", "Stripe", "E-Commerce"],
    features: [
      "Product catalog with search, category and price filters, sorting and pagination",
      "Cart, wishlist and coupon codes with server-side price and stock verification",
      "Secure Stripe Checkout with webhook-confirmed orders and payment status",
      "Customer dashboard for orders, addresses and profile",
      "Admin dashboard to manage products, orders, users, categories, coupons and reviews",
      "Email and Google authentication with role-based route protection",
    ],
    liveLink: "https://shop-sphere-green-five.vercel.app/",
    githubLink: "https://github.com/ashik-mridha/shop-sphere",
    serverLink: "https://github.com/ashik-mridha/shopSphere-server",
    accent: "#14b8a6",
  },

  {
    id: "2",
    title: "SaveBlood",
    subtitle: "A Blood Donation Platform",
    description:
      "Developed a full-stack blood donation platform connecting donors with recipients for faster emergency blood access. Implemented secure authentication and role-based access control for donors, volunteers, and admins. Built blood request, donor management, and donation tracking features with dynamic data handling. Designed a responsive, user-friendly interface optimized for a seamless cross-device experience.",
    image: saveblood,
    tags: ["React", "Node.js", "Express.js", "MongoDB", "Authentication", "Role-Based Access Control", "Blood Donation"],
    features: [
      "Connects donors with recipients for faster emergency blood access",
      "Secure authentication with role-based access for donors, volunteers and admins",
      "Blood request, donor management and donation tracking with dynamic data",
      "Responsive interface optimized for every device",
    ],
    liveLink: "https://save-blood-snowy.vercel.app/",
    githubLink: "https://github.com/ashik-mridha/SaveBlood",
    serverLink: "https://github.com/ashik-mridha/SaveBlood-server",
    accent: "#f43f5e",
  },
  {
    id: "3",
    title: "Idea Vault",
    subtitle: "Share startup concepts with founders worldwide",
    description:
      "An idea-sharing platform where founders and innovators showcase business concepts, collect feedback, and connect with collaborators.",
    image: ideaVault,
    tags: ["React", "Node.js", "Express.js", "MongoDB", "Firebase", "Tailwind", "JWT", "Better Auth"],
    features: [
      "Startup idea submission and feed",
      "Secure auth with Firebase and JWT",
      "Responsive layout with Tailwind CSS",
      "Backend API built on Node.js and Express",
    ],
    liveLink: "https://idea-vault-35bc.vercel.app/",
    githubLink: "https://github.com/ashik-mridha/ideaVault",
    serverLink: "https://github.com/ashik-mridha/ideaVault-server",
    accent: "#10b981",
  },
  {
    id: "4",
    title: "Skil Shaper",
    subtitle: "Easy, Affordable Hostel for Study",
    description:
      "A hostel booking front-end optimized for students, featuring affordable stay options, easy reservation flow, and real-time availability.",
    image: skilShaper,
    tags: ["React", "Node.js", "MongoDB", "Firebase", "Better Auth"],
    features: [
      "Room listings with filters",
      "User-friendly reservation UI",
      "Firebase authentication",
      "Modern React + Tailwind styling",
    ],
    liveLink: "https://a-8-skil-shaper.vercel.app/",
    githubLink: "https://github.com/ashik-mridha/skill-sphere",
    accent: "#06b6d4",
  },
  {
    id: "5",
    title: "Keen Keepers",
    subtitle: "Your personal shelf of meaningful connections.",
    description:
      "A contact management app for preserving and organizing meaningful relationships with a clean digital shelf for every connection.",
    image: keenKeepers,
    tags: ["React", "Node.js", "React Router", "Tailwind"],
    features: [
      "Save and categorize contacts",
      "Easy navigation with React Router",
      "Customizable tags and notes",
      "Responsive design for all screen sizes",
    ],
    liveLink: "https://assignment-7-liard.vercel.app/",
    githubLink: "https://github.com/ashik-mridha/keenkeeper",
    accent: "#3b82f6",
  },
  {
    id: "6",
    title: "Digitool",
    subtitle: "Supercharge Your Digital Workflow",
    description:
      "A digital workspace toolkit that brings productivity tools into one polished interface for fast, modern workflows.",
    image: digitool,
    tags: ["React", "Node.js", "Tailwind"],
    features: [
      "Project organization panels",
      "Task tracking widgets",
      "Clean, responsive build with Tailwind",
      "API-driven backend architecture",
    ],
    liveLink: "https://assignment-digitul-plutform.netlify.app/",
    githubLink: "https://github.com/ashik-mridha/digitul-plartform",
    accent: "#a855f7",
  },
];

export const getProject = (id) => projects.find((p) => p.id === String(id));

export function getAdjacentProjects(id) {
  const i = projects.findIndex((p) => p.id === String(id));
  if (i === -1) return { prev: null, next: null };
  return {
    prev: projects[(i - 1 + projects.length) % projects.length],
    next: projects[(i + 1) % projects.length],
  };
}

export function getRelatedProjects(id, limit = 3) {
  const current = getProject(id);
  if (!current) return [];
  return projects
    .filter((p) => p.id !== current.id)
    .map((p) => ({ p, score: p.tags.filter((t) => current.tags.includes(t)).length }))
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => x.p);
}

/** Tags sorted by how many projects use them. */
export function getTopTags(limit = 8) {
  const counts = new Map();
  projects.forEach((p) => p.tags.forEach((t) => counts.set(t, (counts.get(t) || 0) + 1)));
  return [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, limit).map(([t]) => t);
}
