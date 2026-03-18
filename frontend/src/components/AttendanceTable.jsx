export default function AttendanceTable({ records }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-white/10 bg-white/5 shadow-2xl">
      <table className="min-w-full text-left text-sm">
        <thead className="bg-white/5 text-xs uppercase tracking-wide text-gray-400">
          <tr>
            <th className="px-4 py-3">Date</th>
            <th className="px-4 py-3">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-white/10">
          {records.map((r) => (
            <tr key={r._id} className="hover:bg-white/5">
              <td className="px-4 py-3 text-white">
                {new Date(r.date).toLocaleDateString(undefined, {
                  weekday: "short",
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                })}
              </td>
              <td className="px-4 py-3">
                <span
                  className={
                    r.status === "Present"
                      ? "inline-flex rounded-full bg-emerald-500/20 border border-emerald-500/20 px-2 py-1 text-xs font-bold text-emerald-200"
                      : "inline-flex rounded-full bg-rose-500/20 border border-rose-500/20 px-2 py-1 text-xs font-bold text-rose-200"
                  }
                >
                  {r.status}
                </span>
              </td>
            </tr>
          ))}
          {records.length === 0 ? (
            <tr>
              <td colSpan={2} className="px-4 py-10 text-center text-gray-400">
                No attendance records.
              </td>
            </tr>
          ) : null}
        </tbody>
      </table>
    </div>
  );
}
