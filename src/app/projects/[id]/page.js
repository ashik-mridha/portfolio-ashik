import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FiArrowLeft, FiArrowRight, FiArrowUpRight, FiCheck, FiGithub, FiServer } from "react-icons/fi";
import { Container, Section } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/animations/Reveal";
import { ImageLightbox } from "@/components/sections/ImageLightbox";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { getAdjacentProjects, getProject, getRelatedProjects, projects } from "@/data/projects";

// Unknown ids return a real 404 status instead of a streamed 200.
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const project = getProject(id);
  if (!project) return { title: "Project not found" };
  return {
    title: project.title,
    description: `${project.subtitle}. ${project.description}`.slice(0, 200),
    alternates: { canonical: `/projects/${project.id}` },
    openGraph: { title: `${project.title} | Ashik Mridha`, description: project.subtitle, type: "article" },
  };
}

export default async function ProjectDetail({ params }) {
  const { id } = await params;
  const project = getProject(id);
  if (!project) notFound();

  const { prev, next } = getAdjacentProjects(project.id);
  const related = getRelatedProjects(project.id);

  return (
    <Section className="pt-28 sm:pt-36">
      <Container className="max-w-5xl">
        <Button href="/projects" variant="ghost" size="sm" icon={<FiArrowLeft aria-hidden="true" />} className="-ml-3 mb-6">
          Back to projects
        </Button>

        <Reveal>
          <ImageLightbox image={project.image} alt={`${project.title} project screenshot`} priority />
        </Reveal>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1.6fr_1fr]">
          <Reveal>
            <Badge>Project details</Badge>
            <h1 className="mt-4 font-display text-h2 font-bold tracking-tight">{project.title}</h1>
            <p className="mt-2 text-lg text-accent-text">{project.subtitle}</p>
            <p className="mt-6 leading-8 text-muted">{project.description}</p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={project.liveLink} icon={<FiArrowUpRight aria-hidden="true" />}>
                Live demo
              </Button>
              {project.githubLink && (
                <Button href={project.githubLink} variant="secondary" icon={<FiGithub aria-hidden="true" />}>
                  {project.serverLink ? "Client code" : "Source code"}
                </Button>
              )}
              {project.serverLink && (
                <Button href={project.serverLink} variant="secondary" icon={<FiServer aria-hidden="true" />}>
                  Server code
                </Button>
              )}
            </div>
          </Reveal>

          <Reveal delay={0.1} className="space-y-5">
            <Card className="p-6">
              <h2 className="font-display text-lg font-bold">Key features</h2>
              <ul className="mt-4 space-y-3 text-sm text-muted">
                {project.features.map((f) => (
                  <li key={f} className="flex gap-3">
                    <FiCheck aria-hidden="true" className="mt-0.5 shrink-0 text-accent-text" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </Card>
            <Card className="p-6">
              <h2 className="font-display text-lg font-bold">Tech stack</h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {project.tags.map((t) => (
                  <li key={t}>
                    <Badge tone="neutral">{t}</Badge>
                  </li>
                ))}
              </ul>
            </Card>
          </Reveal>
        </div>

        <nav aria-label="Project navigation" className="mt-16 grid gap-4 sm:grid-cols-2">
          {[
            { p: prev, label: "Previous project", Icon: FiArrowLeft, align: "text-left" },
            { p: next, label: "Next project", Icon: FiArrowRight, align: "text-right sm:items-end" },
          ].map(({ p, label, Icon, align }, i) => (
            <Link
              key={label}
              href={`/projects/${p.id}`}
              className={`glass group flex flex-col rounded-2xl p-5 transition-colors hover:border-primary/50 ${align}`}
            >
              <span className={`flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-subtle ${i === 1 ? "flex-row-reverse" : ""}`}>
                <Icon aria-hidden="true" /> {label}
              </span>
              <span className="mt-2 font-display text-lg font-bold">{p.title}</span>
            </Link>
          ))}
        </nav>

        {related.length > 0 && (
          <section aria-labelledby="related-title" className="mt-20">
            <h2 id="related-title" className="mb-6 font-display text-2xl font-bold">
              Related projects
            </h2>
            <ul className="grid gap-6 md:grid-cols-3">
              {related.map((p) => (
                <li key={p.id}>
                  <ProjectCard project={p} />
                </li>
              ))}
            </ul>
          </section>
        )}
      </Container>
    </Section>
  );
}
