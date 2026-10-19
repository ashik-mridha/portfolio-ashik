import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#020617] text-white flex items-center justify-center px-6 py-16">
      <div className="relative max-w-3xl rounded-[2rem] border border-white/10 bg-slate-950/80 p-10 shadow-[0_30px_80px_rgba(15,23,42,0.55)] backdrop-blur-2xl">
        <div className="absolute inset-0 rounded-[2rem] blur-3xl" style={{ backgroundImage: 'linear-gradient(135deg, rgba(139,92,246,0.18), rgba(56,189,248,0.10), rgba(129,140,248,0.12))' }} />
        <div className="relative z-10 text-center">
          <div className="mx-auto mb-6 flex h-28 w-28 items-center justify-center rounded-full bg-white/10 text-4xl font-bold text-violet-300 shadow-lg shadow-violet-500/10 ring-1 ring-violet-500/20">
            404
          </div>
          <h1 className="text-5xl font-extrabold tracking-tight text-white sm:text-6xl">
            Page not found
          </h1>
          <p className="mt-4 text-sm sm:text-base text-slate-300 max-w-xl mx-auto leading-8">
            The page you’re looking for doesn’t exist or has moved. Let’s take you back to the portfolio so you can keep exploring the best work.
          </p>
          <div className="mt-10 flex justify-center">
            <Link
              href="/"
              className="inline-flex items-center justify-center rounded-full bg-violet-500 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-500/20 transition hover:bg-violet-400"
            >
              Return home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
