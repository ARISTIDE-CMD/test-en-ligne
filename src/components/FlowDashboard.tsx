import type { DataStream, StreamStats } from "@/types/data-stream";
import Card from "@/components/Card";
import Counter from "@/components/Counter";
import SearchBar from "@/components/SearchBar";

interface FlowDashboardProps {
  error: string | null;
  isLoading: boolean;
  onSearchChange: (value: string) => void;
  onToggleStatus: (id: DataStream["id"]) => void;
  search: string;
  stats: StreamStats;
  streams: DataStream[];
}

export default function FlowDashboard({
  error,
  isLoading,
  onSearchChange,
  onToggleStatus,
  search,
  stats,
  streams,
}: FlowDashboardProps) {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-950">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-7 px-5 py-6 sm:px-6 lg:px-8">
        <header className="flex flex-col gap-5 border-b border-slate-200 pb-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase text-blue-700">
              Essingan
            </p>
            <h1 className="text-3xl font-bold text-slate-950">
              Flow Manager
            </h1>
            <p className="max-w-2xl text-sm leading-6 text-slate-600">
              Supervision opérationnelle des flux de données en temps réel.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex h-9 items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3 text-sm font-semibold text-emerald-700">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Live
            </span>
            <span className="inline-flex h-9 items-center rounded-lg border border-slate-200 bg-white px-3 font-mono text-xs font-semibold text-slate-600">
              {stats.totalCount.toString().padStart(2, "0")} streams
            </span>
          </div>
        </header>

        <section className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <SearchBar value={search} onChange={onSearchChange} />
          <Counter stats={stats} />
        </section>

        <section aria-label="Flux de données">
          {isLoading ? (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
              {Array.from({ length: 6 }).map((_, index) => (
                <div
                  className="min-h-[236px] animate-pulse rounded-lg border border-slate-200 bg-white p-5"
                  key={index}
                >
                  <div className="h-4 w-24 rounded bg-slate-200" />
                  <div className="mt-8 h-5 w-3/4 rounded bg-slate-200" />
                  <div className="mt-3 h-4 w-28 rounded bg-slate-200" />
                  <div className="mt-8 h-14 rounded bg-slate-100" />
                </div>
              ))}
            </div>
          ) : null}

          {!isLoading && error ? (
            <div className="flex min-h-[280px] items-center justify-center rounded-lg border border-red-200 bg-red-50 px-6 text-center text-sm font-semibold text-red-700">
              {error}
            </div>
          ) : null}

          {!isLoading && !error && streams.length > 0 ? (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
              {streams.map((stream) => (
                <Card
                  key={stream.id}
                  onToggle={onToggleStatus}
                  stream={stream}
                />
              ))}
            </div>
          ) : null}

          {!isLoading && !error && streams.length === 0 ? (
            <div className="flex min-h-[280px] flex-col items-center justify-center rounded-lg border border-dashed border-slate-300 bg-white px-6 text-center">
              <p className="text-lg font-semibold text-slate-900">
                Aucun flux trouvé
              </p>
              <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500">
                La recherche &quot;{search}&quot; ne correspond à aucun flux du
                dashboard.
              </p>
            </div>
          ) : null}
        </section>
      </div>
    </main>
  );
}
