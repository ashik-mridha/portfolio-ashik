import { Container, Section } from "@/components/ui/Container";

export default function Loading() {
  return (
    <Section className="pt-32 sm:pt-40" role="status" aria-label="Loading project">
      <Container className="max-w-5xl space-y-6" aria-hidden="true">
        <div className="h-5 w-28 animate-pulse rounded bg-fg/10" />
        <div className="aspect-[16/9] animate-pulse rounded-2xl bg-fg/10" />
        <div className="h-10 w-1/2 animate-pulse rounded bg-fg/10" />
        <div className="h-4 w-full animate-pulse rounded bg-fg/10" />
        <div className="h-4 w-3/4 animate-pulse rounded bg-fg/10" />
      </Container>
    </Section>
  );
}
