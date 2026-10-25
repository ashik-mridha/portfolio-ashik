import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <Container className="grid min-h-svh place-items-center py-32 text-center">
      <div className="glass gradient-border max-w-lg rounded-3xl p-10">
        <p className="font-display text-7xl font-extrabold text-gradient">404</p>
        <h1 className="mt-4 font-display text-2xl font-bold">Page not found</h1>
        <p className="mt-3 text-muted">The page you are looking for doesn&apos;t exist or has moved.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button href="/">Return home</Button>
          <Button href="/projects" variant="secondary">
            Browse projects
          </Button>
        </div>
      </div>
    </Container>
  );
}
