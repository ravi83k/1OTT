type KPICardProps = {
  title: string;
  value: string;
  trend?: string;
  status?: string;
  accent?: 'cyan' | 'emerald' | 'violet' | 'amber';
};

const accentStyles = {
  cyan: 'from-cyan-500/20 to-cyan-400/5 border-cyan-400/20',
  emerald: 'from-emerald-500/20 to-emerald-400/5 border-emerald-400/20',
  violet: 'from-violet-500/20 to-violet-400/5 border-violet-400/20',
  amber: 'from-amber-500/20 to-amber-400/5 border-amber-400/20',
};

export default function KPICard({
  title,
  value,
  trend,
  status,
  accent = 'cyan',
}: KPICardProps) {
  return (
    <div className={`rounded-2xl border bg-gradient-to-br ${accentStyles[accent]} p-5 shadow-lg shadow-black/20`}>
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-slate-400">{title}</p>
          <p className="mt-3 text-3xl font-semibold tracking-tight text-white">{value}</p>
        </div>
        <div className="rounded-full border border-white/10 bg-slate-950/50 p-2 text-sm text-slate-300">
          ↗
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between text-sm">
        {trend ? (
          <span className="rounded-full bg-emerald-500/15 px-2.5 py-1 font-medium text-emerald-300">
            {trend}
          </span>
        ) : (
          <span className="text-slate-500">—</span>
        )}

        {status ? (
          <span className="font-medium text-slate-300">{status}</span>
        ) : (
          <span className="text-slate-500">vs last period</span>
        )}
      </div>
    </div>
  );
}
