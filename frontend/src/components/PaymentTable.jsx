export default function PaymentTable({ records }) {
  const formatMonth = (month) => {
    if (!month) return "";
    const d = new Date(`${month}-01T00:00:00`);
    if (Number.isNaN(d.getTime())) return month;
    return d.toLocaleDateString(undefined, { month: "long", year: "numeric" });
  };

  return (
    <div className="overflow-x-auto rounded-xl border border-white/10 bg-white/5 shadow-2xl">
      <table className="min-w-full text-left text-sm">
        <thead className="bg-white/5 text-xs uppercase tracking-wide text-gray-400">
          <tr>
            <th className="px-4 py-3">Month</th>
            <th className="px-4 py-3">Amount</th>
            <th className="px-4 py-3">Paid Date</th>
            <th className="px-4 py-3">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-white/10">
          {records.map((p) => (
            <tr key={p._id} className="hover:bg-white/5">
              <td className="px-4 py-3 text-white">{formatMonth(p.month)}</td>
              <td className="px-4 py-3 text-white">{Number(p.amount).toLocaleString()}</td>
              <td className="px-4 py-3 text-gray-300">
                {new Date(p.paidDate).toLocaleDateString(undefined, {
                  weekday: "short",
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                })}
              </td>
              <td className="px-4 py-3">
                <span
                  className={
                    p.status === "Paid"
                      ? "inline-flex rounded-full bg-emerald-500/20 border border-emerald-500/20 px-2 py-1 text-xs font-bold text-emerald-200"
                      : "inline-flex rounded-full bg-amber-500/20 border border-amber-500/20 px-2 py-1 text-xs font-bold text-amber-200"
                  }
                >
                  {p.status}
                </span>
              </td>
            </tr>
          ))}
          {records.length === 0 ? (
            <tr>
              <td colSpan={4} className="px-4 py-10 text-center text-gray-400">
                No payment records.
              </td>
            </tr>
          ) : null}
        </tbody>
      </table>
    </div>
  );
}
