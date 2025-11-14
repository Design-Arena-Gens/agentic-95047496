export const Moon = () => (
  <div className="pointer-events-none absolute right-12 top-16 h-48 w-48">
    <div className="relative h-full w-full">
      <div className="absolute inset-0 rounded-full bg-gradient-to-br from-slate-100 via-slate-50 to-slate-300 shadow-[0_0_60px_rgba(255,255,255,0.35)]" />
      <div className="absolute inset-0 rounded-full bg-gradient-to-b from-transparent via-transparent to-slate-800/40 mix-blend-multiply" />
      <div className="absolute left-8 top-8 h-8 w-8 rounded-full bg-slate-200/60 blur-sm" />
      <div className="absolute left-20 top-16 h-5 w-5 rounded-full bg-slate-200/50 blur-[1px]" />
      <div className="absolute left-16 top-6 h-6 w-6 rounded-full bg-slate-200/40 blur-[1px]" />
    </div>
  </div>
);

export default Moon;
