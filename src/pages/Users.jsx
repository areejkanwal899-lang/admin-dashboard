import { useState } from "react";
import { usersData } from "../data/data";

function Users() {
  const [search, setSearch] = useState("");

  const filtered = usersData.filter(u =>
    u.name.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-black text-white">Users Management</h1>
        <p className="text-gray-500 text-sm mt-1">Home › <span className="text-blue-400">Users</span></p>
      </div>

      <div className="bg-[#1c2333] border border-[#232c3d] rounded-xl p-6">
        <input
          className="w-full max-w-sm bg-[#0f1117] border border-[#232c3d] rounded-lg px-4 py-2 text-white text-sm outline-none placeholder-gray-600 mb-5"
          placeholder="🔍 Search users…"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#232c3d]">
                {["#", "Name", "Email", "Role", "Status", "Joined"].map(h => (
                  <th key={h} className="text-left text-xs text-gray-500 uppercase tracking-wider pb-3 px-3">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((u, i) => (
                <tr key={u.id} className="border-b border-[#232c3d] hover:bg-[#232c3d] transition-all">
                  <td className="py-3 px-3 text-gray-500">{i + 1}</td>
                  <td className="py-3 px-3 text-white font-semibold">{u.name}</td>
                  <td className="py-3 px-3 text-gray-400">{u.email}</td>
                  <td className="py-3 px-3">
                    <span className="text-xs font-semibold px-2 py-1 rounded-full bg-blue-500/20 text-blue-400">{u.role}</span>
                  </td>
                  <td className="py-3 px-3">
                    <span className={`text-xs font-semibold px-2 py-1 rounded-full ${
                      u.status === "Active" ? "bg-emerald-500/20 text-emerald-400" :
                      u.status === "Inactive" ? "bg-red-500/20 text-red-400" :
                      "bg-yellow-500/20 text-yellow-400"
                    }`}>{u.status}</span>
                  </td>
                  <td className="py-3 px-3 text-gray-500">{u.joined}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Users;