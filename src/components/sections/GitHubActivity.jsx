import { FiGithub, FiStar, FiArrowUpRight } from "react-icons/fi";
import { Container, Section } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Stagger, StaggerItem } from "@/components/animations/Reveal";
import { site } from "@/lib/site";

const fmt = (iso) =>
  new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" }).format(new Date(iso));

/** Latest public repos from the GitHub API (data fetched server-side, cached 1h). */
export function GitHubActivity({ data }) {
  return (
    <Section id="github" aria-labelledby="github-title" className="py-10 sm:py-14">
      <Container>
        <SectionHeading
          id="github-title"
          eyebrow="Open source"
          title="Latest on"
          highlight="GitHub"
          subtitle={data ? `${data.publicRepos} public repositories · ${data.followers} followers` : "Browse my repositories and recent work on GitHub."}
        />
        {data && data.repos.length > 0 ? (
          <Stagger className="grid gap-4 sm:grid-cols-2" gap={0.08}>
            {data.repos.map((r) => (
              <StaggerItem key={r.id}>
                <Card className="h-full">
                  <a
                    href={r.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block h-full p-5"
                    aria-label={`${r.name} on GitHub (opens in a new tab)`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-display text-lg font-bold">{r.name}</h3>
                      <FiArrowUpRight aria-hidden="true" className="shrink-0 text-subtle transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </div>
                    <p className="mt-2 line-clamp-2 min-h-12 text-sm text-muted">{r.description || "No description provided."}</p>
                    <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-subtle">
                      {r.language && <span className="font-medium text-accent-text">{r.language}</span>}
                      <span className="inline-flex items-center gap-1">
                        <FiStar aria-hidden="true" /> {r.stars}
                      </span>
                      <span>Updated {fmt(r.pushedAt)}</span>
                    </div>
                  </a>
                </Card>
              </StaggerItem>
            ))}
          </Stagger>
        ) : null}
        <div className="mt-8 text-center">
          <Button href={site.social.github} variant="secondary" icon={<FiGithub aria-hidden="true" />}>
            View GitHub profile
          </Button>
        </div>
      </Container>
    </Section>
  );
}
