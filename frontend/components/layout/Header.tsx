export default function Header() {
  return (
    <header className="flex items-center justify-between border-b border-white/10 bg-slate-950/70 px-6 py-4 backdrop-blur-xl">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
          AI Command Center
        </p>
        <h2 className="text-xl font-semibold text-white">Executive Overview</h2>
      </div>

      <div className="flex items-center gap-3">
        <label className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-400 md:flex">
          <span>🔎</span>
          <input
            type="text"
            placeholder="Search insights"
            className="w-40 bg-transparent outline-none placeholder:text-slate-500"
          />
        </label>

        <button
          type="button"
          aria-label="Notifications"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-200 transition hover:bg-white/10"
        >
          🔔
        </button>

        <div className="flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-3 py-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-cyan-400 to-blue-600 font-semibold text-slate-950">
            R
          </div>
          <div className="hidden sm:block">
            <p className="text-sm font-medium text-white">Ravi</p>
            <p className="text-xs text-slate-400">Admin</p>
          </div>
        </div>
      </div>
    </header>
  );
}
