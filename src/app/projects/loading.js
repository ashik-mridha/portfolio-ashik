export default function Loading() {
  return (
    <div className="min-h-screen bg-[#020617] text-white flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-6xl space-y-8 animate-pulse">
        <div className="h-28 rounded-[2rem] border border-white/10 bg-slate-950/80" />
        <div className="grid gap-8 md:grid-cols-2">
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-6"
            >
              <div className="h-56 rounded-[1.5rem] bg-slate-900/70 mb-6" />
              <div className="h-5 w-2/3 rounded-full bg-slate-900/70 mb-3" />
              <div className="h-4 w-1/2 rounded-full bg-slate-900/70 mb-3" />
              <div className="grid gap-3 grid-cols-2">
                <span className="h-8 rounded-full bg-slate-900/70 block" />
                <span className="h-8 rounded-full bg-slate-900/70 block" />
              </div>
              <div className="mt-6 h-12 rounded-full bg-slate-900/70" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
