import KPICard from './KPICard';

type KPIItem = {
  title: string;
  value: string;
  trend?: string;
  status?: string;
  accent?: 'cyan' | 'emerald' | 'violet' | 'amber';
};

type KPIGridProps = {
  items: KPIItem[];
};

export default function KPIGrid({ items }: KPIGridProps) {
  return (
    <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {items.map((item) => (
        <KPICard key={item.title} {...item} />
      ))}
    </div>
  );
}
