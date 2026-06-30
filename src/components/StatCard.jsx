function StatCard({ title, value, icon, change, up }) {
  return (
    <div className="bg-[#1c2333] border border-[#232c3d] rounded-xl p-5 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <span className="text-xs text-gray-500 uppercase tracking-wider">{title}</span>
        <span className="text-2xl">{icon}</span>
      </div>
      <div className="text-3xl font-black text-white font-mono">{value}</div>
      <div className={`text-xs font-semibold ${up ? "text-emerald-400" : "text-red-400"}`}>
        {up ? "▲" : "▼"} {change} vs last month
      </div>
    </div>
  );
}

export default StatCard;