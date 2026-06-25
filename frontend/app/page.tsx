import DashboardLayout from '@/components/layout/DashboardLayout';
import KPIGrid from '@/components/dashboard/KPIGrid';
import { kpiItems } from '@/data/dashboardData';

export default function Home() {
  return (
    <DashboardLayout>
      <section className="rounded-3xl border border-white/10 bg-slate-900/70 p-8 shadow-2xl shadow-black/30">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
            Executive Dashboard
          </p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            Welcome Ravi
          </h1>
          <p className="mt-4 text-lg leading-8 text-slate-400">
            Your AI-powered command center for OTT growth, content performance, and revenue operations is being prepared.
          </p>
        </div>

        <KPIGrid items={kpiItems} />

        <div className="mt-8 rounded-2xl border border-cyan-500/20 bg-cyan-500/10 p-5 text-cyan-100">
          Dashboard coming soon...
        </div>
      </section>
    </DashboardLayout>
  );
}