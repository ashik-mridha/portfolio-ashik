import Link from "next/link";

export default function ProjectNotFound() {
  return (
    <div className="min-h-screen bg-[#020617] text-white flex items-center justify-center px-6 py-16">
      <div className="relative max-w-3xl rounded-[2rem] border border-white/10 bg-slate-950/80 p-10 shadow-[0_30px_80px_rgba(15,23,42,0.55)] backdrop-blur-2xl">
        <div className="absolute inset-0 rounded-[2rem] blur-3xl" style={{ backgroundImage: 'linear-gradient(135deg, rgba(34,211,238,0.14), rgba(59,130,246,0.10), rgba(168,85,247,0.12))' }} />
        <div className="relative z-10 text-center">
          <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-cyan-500/10 text-4xl font-bold text-cyan-300 shadow-lg shadow-cyan-500/20 ring-1 ring-cyan-500/20 animate-pulse">
            404
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            Project not found
          </h1>
          <p className="mt-4 text-sm sm:text-base text-slate-300 max-w-xl mx-auto leading-8">
            The project you're trying to view doesn’t exist yet or the link is broken. Go back to the portfolio to explore the available work.
          </p>
          <div className="mt-10 flex justify-center gap-4 flex-wrap">
            <Link
              href="/"
              className="inline-flex items-center justify-center rounded-full bg-cyan-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-cyan-500/20 transition hover:bg-cyan-400"
            >
              Back to Portfolio
            </Link>
            <Link
              href="/projects"
              className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-gray-100 transition hover:bg-white/10"
            >
              Explore projects
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
