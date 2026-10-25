import { FiArrowRight } from "react-icons/fi";
import { Container, Section } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { ProjectsExplorer } from "./ProjectsExplorer";

export function Projects() {
  return (
    <Section id="projects" aria-labelledby="projects-title">
      <Container>
        <SectionHeading
          id="projects-title"
          eyebrow="Selected work"
          title="Featured"
          highlight="projects"
          subtitle="Full-stack and frontend applications I have designed and built. Filter by technology or open any project for details."
        />
        <ProjectsExplorer variant="home" />
        <div className="mt-12 text-center">
          <Button href="/projects" variant="secondary" size="lg" icon={<FiArrowRight aria-hidden="true" />} className="flex-row-reverse">
            Browse all projects
          </Button>
        </div>
      </Container>
    </Section>
  );
}
