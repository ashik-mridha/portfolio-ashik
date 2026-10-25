import { Container, Section } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectsExplorer } from "@/components/sections/ProjectsExplorer";

export const metadata = {
  title: "Projects",
  description: "Full-stack and frontend projects built by Ashik Mridha with React, Next.js, Node.js, Express and MongoDB.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <Section className="pt-32 sm:pt-40" aria-labelledby="projects-page-title">
      <Container>
        <SectionHeading
          id="projects-page-title"
          eyebrow="Portfolio"
          title="All"
          highlight="projects"
          subtitle="Search, filter and sort everything I have built."
        />
        <ProjectsExplorer variant="full" />
      </Container>
    </Section>
  );
}
