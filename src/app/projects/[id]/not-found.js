import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export const metadata = { title: "Project not found" };

export default function ProjectNotFound() {
  return (
    <Container className="grid min-h-svh place-items-center py-32 text-center">
      <div className="glass gradient-border max-w-lg rounded-3xl p-10">
        <p className="font-display text-6xl font-extrabold text-gradient">404</p>
        <h1 className="mt-4 font-display text-2xl font-bold">Project not found</h1>
        <p className="mt-3 text-muted">This project doesn&apos;t exist or may have been removed.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button href="/projects">All projects</Button>
          <Button href="/" variant="secondary">
            Home
          </Button>
        </div>
      </div>
    </Container>
  );
}
