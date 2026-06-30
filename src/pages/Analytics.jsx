import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const barData = [
  { d: "Mon", sessions: 420 }, { d: "Tue", sessions: 380 },
  { d: "Wed", sessions: 510 }, { d: "Thu", sessions: 470 },
  { d: "Fri", sessions: 600 }, { d: "Sat", sessions: 350 }, { d: "Sun", sessions: 290 },
];

function Analytics() {
  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-black text-white">Analytics</h1>
        <p className="text-gray-500 text-sm mt-1">Home › <span className="text-blue-400">Analytics</span></p>
      </div>
      <div className="bg-[#1c2333] border border-[#232c3d] rounded-xl p-6">
        <h2 className="text-white font-bold text-base mb-4">Weekly Sessions</h2>
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={barData} barSize={32}>
            <CartesianGrid strokeDasharray="3 3" stroke="#232c3d" vertical={false} />
            <XAxis dataKey="d" tick={{ fontSize: 11, fill: "#6b7280" }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: "#6b7280" }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ background: "#1c2333", border: "1px solid #232c3d", borderRadius: 8, fontSize: 12, color: "#fff" }} />
            <Bar dataKey="sessions" fill="#4f8ef7" radius={[6, 6, 0, 0]} name="Sessions" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default Analytics;