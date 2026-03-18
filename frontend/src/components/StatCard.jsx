export default function StatCard({
  title,
  value,
  icon: Icon,
  trend,
  trendUp,
  bgColor = "bg-fuchsia-500/20",
  iconColor = "text-fuchsia-400",
}) {
  return (
    <div className="bg-white/5 border border-white/10 p-6 rounded-xl shadow-2xl">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs uppercase tracking-wider text-gray-400 font-bold">{title}</p>
          <p className="text-3xl font-bold text-white mt-2">{value}</p>
        </div>
        {Icon ? (
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${bgColor} ${iconColor}`}>
            <Icon className="w-6 h-6" />
          </div>
        ) : null}
      </div>

      {trend ? (
        <div className="mt-4 flex items-center gap-2">
          <span
            className={
              trendUp
                ? "text-emerald-400 text-xs font-bold"
                : "text-red-400 text-xs font-bold"
            }
          >
            {trend}
          </span>
          <span className="text-gray-500 text-xs">vs last period</span>
        </div>
      ) : null}
    </div>
  );
}
