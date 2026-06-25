import type { ReactNode } from 'react';

type NavItem = {
  label: string;
  icon: ReactNode;
  active?: boolean;
};

const navItems: NavItem[] = [
  { label: 'Dashboard', icon: '🏠', active: true },
  { label: 'Product', icon: '📊' },
  { label: 'Content', icon: '🎬' },
  { label: 'Revenue', icon: '💰' },
  { label: 'Playback', icon: '📺' },
  { label: 'AI Insights', icon: '🤖' },
  { label: 'Settings', icon: '⚙️' },
];

export default function Sidebar() {
  return (
    <aside className="flex h-full w-72 flex-col border-r border-white/10 bg-slate-950/80 px-6 py-6 backdrop-blur-xl">
      <div className="mb-8 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600 font-semibold text-slate-950">
          1
        </div>
        <div>
          <p className="text-lg font-semibold tracking-tight text-white">1OTT</p>
          <p className="text-sm text-slate-400">Command Center</p>
        </div>
      </div>

      <nav className="space-y-2">
        {navItems.map((item) => (
          <button
            key={item.label}
            type="button"
            className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-medium transition ${
              item.active
                ? 'bg-white/10 text-white shadow-lg shadow-cyan-500/10'
                : 'text-slate-400 hover:bg-white/5 hover:text-white'
            }`}
          >
            <span className="text-base">{item.icon}</span>
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="mt-auto rounded-2xl border border-cyan-500/20 bg-cyan-500/10 p-4">
        <p className="text-sm font-semibold text-cyan-200">AI Executive View</p>
        <p className="mt-1 text-sm text-slate-400">
          Track product, content, and revenue signals from one place.
        </p>
      </div>
    </aside>
  );
}
