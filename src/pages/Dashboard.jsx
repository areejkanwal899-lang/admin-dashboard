import StatCard from "../components/StatCard";
import { statsData, areaData } from "../data/data";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

function Dashboard() {
  return (
    <div>
      {/* PAGE HEADER */}
      <div className="mb-6">
        <h1 className="text-2xl font-black text-white">Dashboard Overview</h1>
        <p className="text-gray-500 text-sm mt-1">Home › <span className="text-blue-400">Dashboard</span></p>
      </div>

      {/* STAT CARDS */}
      <div className="grid grid-cols-4 gap-5 mb-6">
        {statsData.map((s, i) => (
          <StatCard key={i} {...s} />
        ))}
      </div>

      {/* CHART */}
      <div className="bg-[#1c2333] border border-[#232c3d] rounded-xl p-6">
        <h2 className="text-white font-bold text-base mb-4">Revenue & Users — 12 Months</h2>
        <ResponsiveContainer width="100%" height={250}>
          <AreaChart data={areaData}>
            <defs>
              <linearGradient id="gRev" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#4f8ef7" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#4f8ef7" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#232c3d" vertical={false} />
            <XAxis dataKey="m" tick={{ fontSize: 11, fill: "#6b7280" }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: "#6b7280" }} axisLine={false} tickLine={false} tickFormatter={v => `$${v / 1000}k`} />
            <Tooltip contentStyle={{ background: "#1c2333", border: "1px solid #232c3d", borderRadius: 8, fontSize: 12, color: "#fff" }} />
            <Area type="monotone" dataKey="revenue" stroke="#4f8ef7" strokeWidth={2} fill="url(#gRev)" name="Revenue" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default Dashboard;