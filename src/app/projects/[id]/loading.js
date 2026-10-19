export default function Loading() {
  return (
    <div className="min-h-screen bg-[#020617] text-white flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-6xl rounded-[2rem] border border-white/10 bg-slate-950/80 p-10 shadow-2xl shadow-slate-950/30 backdrop-blur-md animate-pulse">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="h-96 rounded-[1.5rem] bg-slate-900/70" />
          <div className="space-y-5">
            <div className="h-6 w-40 rounded-full bg-slate-900/70" />
            <div className="h-12 rounded-full bg-slate-900/70 w-3/4" />
            <div className="h-5 rounded-full bg-slate-900/70 w-full" />
            <div className="h-5 rounded-full bg-slate-900/70 w-11/12" />
            <div className="grid gap-3 grid-cols-2">
              <div className="h-8 rounded-full bg-slate-900/70" />
              <div className="h-8 rounded-full bg-slate-900/70" />
            </div>
            <div className="h-32 rounded-[1.5rem] bg-slate-900/70" />
          </div>
        </div>
      </div>
    </div>
  );
}
