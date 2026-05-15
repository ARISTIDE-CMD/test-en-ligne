import type { DataStream, StreamPriority } from "@/types/data-stream";

interface CardProps {
  stream: DataStream;
  onToggle: (id: DataStream["id"]) => void;
}

const dateFormatter = new Intl.DateTimeFormat("fr-FR", {
  day: "2-digit",
  month: "short",
  year: "numeric",
});

const priorityConfig: Record<
  StreamPriority,
  { label: string; chip: string; accent: string }
> = {
  High: {
    label: "Haute",
    chip: "border-red-200 bg-red-50 text-red-700",
    accent: "bg-red-500",
  },
  Medium: {
    label: "Moyenne",
    chip: "border-amber-200 bg-amber-50 text-amber-700",
    accent: "bg-amber-500",
  },
  Low: {
    label: "Basse",
    chip: "border-sky-200 bg-sky-50 text-sky-700",
    accent: "bg-sky-500",
  },
};

export default function Card({ stream, onToggle }: CardProps) {
  const isActive = stream.status === "Active";
  const priority = priorityConfig[stream.priority];

  return (
    <article className="group relative min-h-[236px] rounded-lg border border-slate-200 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md">
      <div
        aria-hidden="true"
        className={`absolute left-0 top-5 h-10 w-1 rounded-r ${priority.accent}`}
      />

      <div className="flex items-start justify-between gap-3">
        <span className="font-mono text-xs font-semibold uppercase text-slate-500">
          {stream.id}
        </span>
        <span
          className={`inline-flex h-7 items-center rounded-md border px-2 text-xs font-semibold ${priority.chip}`}
        >
          {priority.label}
        </span>
      </div>

      <div className="mt-5 space-y-2">
        <h2 className="text-lg font-semibold leading-7 tracking-normal text-slate-950">
          {stream.name}
        </h2>
        <time
          className="block font-mono text-xs font-medium text-slate-500"
          dateTime={stream.date}
        >
          {dateFormatter.format(new Date(stream.date))}
        </time>
      </div>

      <dl className="mt-6 grid grid-cols-2 gap-3 border-y border-slate-100 py-3 text-sm">
        <div>
          <dt className="text-xs font-medium text-slate-500">Statut</dt>
          <dd
            className={`mt-1 font-semibold ${
              isActive ? "text-emerald-700" : "text-slate-500"
            }`}
          >
            {isActive ? "Actif" : "Inactif"}
          </dd>
        </div>
        <div>
          <dt className="text-xs font-medium text-slate-500">Priorité</dt>
          <dd className="mt-1 font-semibold text-slate-800">
            {priority.label}
          </dd>
        </div>
      </dl>

      <div className="mt-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span
            className={`h-2.5 w-2.5 rounded-full ${
              isActive ? "bg-emerald-500" : "bg-slate-300"
            }`}
          />
          <span className="text-sm font-semibold text-slate-700">
            {isActive ? "En ligne" : "En pause"}
          </span>
        </div>

        <button
          type="button"
          aria-checked={isActive}
          aria-label={`${isActive ? "Désactiver" : "Activer"} ${stream.name}`}
          className={`inline-flex h-8 w-14 items-center rounded-full border p-1 transition focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
            isActive
              ? "border-emerald-500 bg-emerald-500"
              : "border-slate-300 bg-slate-200"
          }`}
          role="switch"
          onClick={() => onToggle(stream.id)}
        >
          <span
            aria-hidden="true"
            className={`h-6 w-6 rounded-full bg-white shadow-sm transition ${
              isActive ? "translate-x-6" : "translate-x-0"
            }`}
          />
        </button>
      </div>
    </article>
  );
}
