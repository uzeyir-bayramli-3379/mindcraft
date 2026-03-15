interface MetricCardProps {
  label: string;
  value: string;
  trend: string;
  trendDirection: "up" | "down";
  description: string;
}

export default function MetricCard({
  label,
  value,
  trend,
  trendDirection,
  description,
}: MetricCardProps) {
  const isPositive = trendDirection === "up";

  return (
    <div className="glass-card rounded-2xl p-6 transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5">
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">
          {label}
        </span>
        <span
          className={`inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full ${
            isPositive
              ? "bg-emerald-50 text-emerald-700"
              : "bg-amber-50 text-amber-700"
          }`}
        >
          <svg
            className={`w-3 h-3 ${!isPositive ? "rotate-180" : ""}`}
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2.5}
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4.5 15.75l7.5-7.5 7.5 7.5"
            />
          </svg>
          {trend}
        </span>
      </div>
      <div className="text-3xl font-bold text-slate-900 mb-1">{value}</div>
      <p className="text-sm text-slate-500">{description}</p>
    </div>
  );
}
