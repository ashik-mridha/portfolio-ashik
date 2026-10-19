import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { promises as fs } from "fs";
import { join } from "path";

async function getProject(id) {
  const projectsPath = join(process.cwd(), "public", "projects.json");
  const raw = await fs.readFile(projectsPath, "utf8");
  const projects = JSON.parse(raw);
  return projects.find((project) => String(project.id) === String(id));
}

export default async function ProjectDetail({ params }) {
  const project = await getProject(params.id);

  if (!project) {
    notFound();
  }

  return (
    <div className="min-h-screen w-full bg-[#020617] text-white py-20 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl rounded-[2rem] border border-white/10 bg-slate-950/80 p-6 shadow-2xl shadow-slate-950/30 backdrop-blur-md">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
          <div className="relative w-full lg:w-1/2 h-90 overflow-hidden rounded-[1.5rem] border border-white/10 bg-slate-900">
            <Image
              src={project.image}
              alt={project.title}
              fill
              className="object-cover"
            />
          </div>

          <div className="w-full lg:w-1/2">
            <p className="uppercase tracking-[6px] text-purple-400 text-xs sm:text-sm font-semibold">
              Project Details
            </p>
            <h1 className="mt-4 text-4xl font-bold text-white sm:text-5xl">
              {project.title}
            </h1>
            <p className="mt-4 text-gray-300 text-base leading-relaxed sm:text-lg">
              {project.subtitle}
            </p>
            <p className="mt-4 text-gray-400 max-w-xl text-sm sm:text-base leading-relaxed">
              {project.description}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-[1px] text-gray-200"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={project.liveLink}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center justify-center rounded-full bg-indigo-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 transition hover:bg-indigo-400"
              >
                View Live Demo
              </a>
              {project.githubLink && project.githubLink !== "#" ? (
                <a
                  href={project.githubLink}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center justify-center rounded-full bg-slate-900/90 px-5 py-3 text-sm font-semibold text-gray-100 border border-white/10 transition hover:bg-slate-800"
                >
                  View Code
                </a>
              ) : null}
            </div>

            <div className="mt-10 rounded-3xl bg-slate-900/80 p-6 border border-white/10">
              <h2 className="text-xl font-semibold text-white">What you will see</h2>
              <ul className="mt-4 space-y-3 text-sm text-gray-300">
                {project.features.map((feature) => (
                  <li key={feature} className="flex gap-3">
                    <span className="mt-1 h-2 w-2 rounded-full bg-purple-400" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:justify-between sm:items-center">
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            Back to portfolio
          </Link>
          <p className="text-sm text-gray-500">Project ID: {project.id}</p>
        </div>
      </div>
    </div>
  );
}
