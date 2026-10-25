"use client";

import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export default function Error({ unstable_retry }) {
  return (
    <Container className="grid min-h-svh place-items-center py-32 text-center">
      <div className="glass gradient-border max-w-lg rounded-3xl p-10">
        <p className="font-display text-5xl font-extrabold text-gradient">Oops</p>
        <h1 className="mt-4 font-display text-2xl font-bold">Something went wrong</h1>
        <p className="mt-3 text-muted">An unexpected error occurred while loading this page. You can try again or head back home.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button onClick={() => unstable_retry()}>Try again</Button>
          <Button href="/" variant="secondary">
            Go home
          </Button>
        </div>
      </div>
    </Container>
  );
}
