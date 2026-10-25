// Single source of truth for personal info, links and SEO defaults.

const RESUME_FILE_ID = "1oeZhl2SdqaX0vLS2CZeXYSumpgBwNnpR";
const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const site = {
  name: "Ashik Mridha",
  shortName: "Ashik",
  title: "Ashik Mridha | MERN Stack Developer",
  description:
    "Portfolio of Ashik Mridha, a MERN Stack Developer from Bangladesh building responsive, high-performance web apps with React, Next.js, Node.js, Express and MongoDB.",
  keywords: [
    "Ashik Mridha",
    "MERN Stack Developer",
    "React Developer",
    "Next.js Developer",
    "Frontend Developer",
    "Node.js",
    "MongoDB",
    "Bangladesh",
    "Portfolio",
  ],
  url:
    process.env.NEXT_PUBLIC_SITE_URL ||
    (vercelUrl ? `https://${vercelUrl}` : "http://localhost:3000"),
  tagline: "Strategy. Execution. Growth.",
  summary:
    "Frontend Web Developer proficient in React, Next.js, Node.js, and Tailwind CSS. Passionate about building responsive, high-performance web applications and eager to contribute innovative solutions to a dynamic team.",
  roles: ["MERN Stack Developer", "Frontend Web Developer", "React & Next.js Specialist"],
  location: "Nilphamari, Rangpur, Bangladesh",
  timezone: "Asia/Dhaka",
  // First-visit logo intro (~1.1s). Set to false to disable it entirely.
  intro: true,
  // Flip to false to hide the pulsing "Available for work" badge.
  available: true,
  email: "ashikmridha792@gmail.com",
  phone: { display: "+880 1341 468079", tel: "+8801341468079" },
  whatsapp: { display: "+880 1622 517852", href: "https://wa.me/8801622517852" },
  social: {
    github: "https://github.com/ashik-mridha",
    linkedin: "https://www.linkedin.com/in/ashik-mridha-793",
    facebook: "https://www.facebook.com/md.ashik.mirdha.2024",
  },
  githubUser: "ashik-mridha",
  // CV hosted on Google Drive (sharing must be "Anyone with the link can view").
  resume: {
    fileId: RESUME_FILE_ID,
    viewUrl: `https://drive.google.com/file/d/${RESUME_FILE_ID}/view`,
    downloadUrl: `https://drive.google.com/uc?export=download&id=${RESUME_FILE_ID}`,
  },
  education: [
    {
      title: "Complete Web Development Course",
      org: "Programming Hero",
    },
  ],
};

export const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "expertise", label: "Expertise" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];
