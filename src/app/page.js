import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Expertise } from "@/components/sections/Expertise";
import { Skills } from "@/components/sections/Skills";
import { Projects } from "@/components/sections/Projects";
import { GitHubActivity } from "@/components/sections/GitHubActivity";
import { Contact } from "@/components/sections/Contact";
import { getGithubData } from "@/lib/github";

// Re-generate hourly so GitHub data stays fresh (ISR).
export const revalidate = 3600;

export default async function Home() {
  const github = await getGithubData();

  return (
    <>
      <Hero />
      <About repoCount={github?.publicRepos} />
      <Expertise />
      <Skills />
      <Projects />
      <GitHubActivity data={github} />
      <Contact />
    </>
  );
}
