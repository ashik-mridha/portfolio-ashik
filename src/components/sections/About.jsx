import { FiBookOpen, FiMapPin } from "react-icons/fi";
import { Container, Section } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { Counter } from "@/components/animations/Counter";
import { site } from "@/lib/site";
import { projects } from "@/data/projects";
import { skills } from "@/data/skills";

export function About({ repoCount }) {
  const stats = [
    { label: "Projects built", value: projects.length },
    { label: "Core technologies", value: skills.length },
    ...(repoCount ? [{ label: "Public GitHub repos", value: repoCount }] : []),
  ];

  return (
    <Section id="about" aria-labelledby="about-title">
      <Container>
        <SectionHeading
          id="about-title"
          eyebrow="About me"
          title="Building for the web,"
          highlight="end to end"
          subtitle={site.summary}
        />

        <Stagger className="grid gap-5 sm:grid-cols-3" gap={0.1}>
          {stats.map((s) => (
            <StaggerItem key={s.label}>
              <Card className="p-6 text-center">
                <p className="font-display text-5xl font-extrabold text-gradient">
                  <Counter value={s.value} />
                </p>
                <p className="mt-2 text-sm font-medium text-muted">{s.label}</p>
              </Card>
            </StaggerItem>
          ))}
        </Stagger>

        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          <Reveal>
            <Card className="h-full p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-primary/15 text-primary-text">
                  <FiMapPin aria-hidden="true" />
                </span>
                <h3 className="font-display text-h3 font-bold">Based in Bangladesh</h3>
              </div>
              <p className="mt-4 leading-7 text-muted">{site.location}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {site.roles.map((r) => (
                  <Badge key={r}>{r}</Badge>
                ))}
              </div>
            </Card>
          </Reveal>

          <Reveal delay={0.1}>
            <Card className="h-full p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent/15 text-accent-text">
                  <FiBookOpen aria-hidden="true" />
                </span>
                <h3 className="font-display text-h3 font-bold">Education</h3>
              </div>
              <ol className="relative mt-6 space-y-6 border-l border-line-strong pl-6">
                {site.education.map((e) => (
                  <li key={e.title} className="relative">
                    <span className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full bg-primary ring-4 ring-bg" aria-hidden="true" />
                    <p className="font-semibold text-fg">{e.title}</p>
                    <p className="text-sm text-muted">{e.org}</p>
                  </li>
                ))}
              </ol>
            </Card>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
