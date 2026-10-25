import { Container, Section } from "@/components/ui/Container";

function SkeletonCard() {
  return (
    <div className="glass overflow-hidden rounded-xl" aria-hidden="true">
      <div className="aspect-[16/9] animate-pulse bg-fg/10" />
      <div className="space-y-3 p-6">
        <div className="h-5 w-2/3 animate-pulse rounded bg-fg/10" />
        <div className="h-4 w-full animate-pulse rounded bg-fg/10" />
        <div className="flex gap-2 pt-2">
          <div className="h-6 w-16 animate-pulse rounded bg-fg/10" />
          <div className="h-6 w-16 animate-pulse rounded bg-fg/10" />
          <div className="h-6 w-16 animate-pulse rounded bg-fg/10" />
        </div>
      </div>
    </div>
  );
}

export default function Loading() {
  return (
    <Section className="pt-32 sm:pt-40" role="status" aria-label="Loading projects">
      <Container>
        <div className="mx-auto mb-14 max-w-xl space-y-4 text-center" aria-hidden="true">
          <div className="mx-auto h-4 w-24 animate-pulse rounded bg-fg/10" />
          <div className="mx-auto h-10 w-64 animate-pulse rounded bg-fg/10" />
        </div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {[0, 1, 2].map((i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      </Container>
    </Section>
  );
}
