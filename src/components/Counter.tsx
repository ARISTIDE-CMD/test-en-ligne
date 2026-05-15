import type { StreamStats } from "@/types/data-stream";

interface CounterProps {
  stats: StreamStats;
}

export default function Counter({ stats }: CounterProps) {
  const items = [
    {
      label: "Affichés",
      value: stats.filteredCount,
      detail:
        stats.filteredCount < stats.totalCount ? `sur ${stats.totalCount}` : "total",
      tone: "text-blue-700",
    },
    {
      label: "Actifs",
      value: stats.activeCount,
      detail: "en ligne",
      tone: "text-emerald-700",
    },
    {
      label: "Inactifs",
      value: stats.inactiveCount,
      detail: "en pause",
      tone: "text-slate-600",
    },
    {
      label: "Priorité haute",
      value: stats.highPriorityCount,
      detail: "à suivre",
      tone: "text-red-700",
    },
  ];

  return (
    <div
      aria-label="Compteurs des flux filtrés"
      className="grid w-full grid-cols-2 gap-3 sm:grid-cols-4 lg:max-w-2xl"
    >
      {items.map((item) => (
        <div
          className="min-h-[86px] rounded-lg border border-slate-200 bg-white px-4 py-3"
          key={item.label}
        >
          <p className="text-xs font-semibold uppercase text-slate-500">
            {item.label}
          </p>
          <div className="mt-2 flex items-end gap-2">
            <span className={`text-2xl font-bold leading-none ${item.tone}`}>
              {item.value}
            </span>
            <span className="pb-0.5 text-xs font-medium text-slate-500">
              {item.detail}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
