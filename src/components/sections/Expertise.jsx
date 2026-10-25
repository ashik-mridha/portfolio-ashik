import { FiCloud, FiCode, FiDatabase, FiServer } from "react-icons/fi";
import { Container, Section } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Tag } from "@/components/ui/Badge";
import { Stagger, StaggerItem } from "@/components/animations/Reveal";

const expertise = [
  {
    id: "01",
    icon: FiCode,
    title: "Frontend Development",
    description: "Building responsive, scalable and modern user interfaces using React.js, Next.js and Tailwind CSS.",
    tech: ["React.js", "Next.js", "Tailwind CSS"],
  },
  {
    id: "02",
    icon: FiServer,
    title: "Backend Integration",
    description: "Creating APIs and handling server-side logic with Node.js and Express.js.",
    tech: ["Node.js", "Express.js"],
  },
  {
    id: "03",
    icon: FiDatabase,
    title: "Database & Authentication",
    description: "Managing MongoDB databases and implementing secure authentication systems with Firebase.",
    tech: ["MongoDB", "Firebase"],
  },
  {
    id: "04",
    icon: FiCloud,
    title: "Deployment & Tools",
    description: "Deploying applications using Vercel and Netlify while managing workflow with Git & GitHub.",
    tech: ["Vercel", "Netlify", "Git", "GitHub"],
  },
];

export function Expertise() {
  return (
    <Section id="expertise" aria-labelledby="expertise-title">
      <Container>
        <SectionHeading
          id="expertise-title"
          eyebrow="What I bring"
          title="Core"
          highlight="Expertise"
          subtitle="From frontend interfaces to backend integration, I build responsive and scalable web applications focused on performance and user experience."
        />
        <Stagger className="grid gap-5 md:grid-cols-2 xl:grid-cols-4" gap={0.1}>
          {expertise.map(({ id, icon: Icon, title, description, tech }) => (
            <StaggerItem key={id}>
              <Card tilt className="h-full p-6">
                <div className="flex items-center justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-primary/15 text-primary-text transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
                    <Icon aria-hidden="true" size={22} />
                  </span>
                  <span className="font-display text-sm font-bold text-subtle">{id}</span>
                </div>
                <h3 className="mt-6 font-display text-xl font-bold">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted">{description}</p>
                <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${title} technologies`}>
                  {tech.map((t) => (
                    <li key={t}>
                      <Tag>{t}</Tag>
                    </li>
                  ))}
                </ul>
              </Card>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </Section>
  );
}
