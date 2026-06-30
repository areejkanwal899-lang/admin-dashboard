const NAV = [
  { id: "dashboard", label: "Dashboard", icon: "⊞" },
  { id: "users", label: "Users", icon: "👥" },
  { id: "analytics", label: "Analytics", icon: "📈" },
  { id: "profile", label: "Profile", icon: "👤" },
  { id: "settings", label: "Settings", icon: "⚙️" },
];

function Sidebar({ page, setPage }) {
  return (
    <aside className="w-60 min-h-screen bg-[#161b27] border-r border-[#232c3d] flex flex-col fixed top-0 left-0 z-50">
      
      {/* LOGO */}
      <div className="flex items-center gap-3 px-5 py-5 border-b border-[#232c3d]">
        <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-black text-sm">
          AP
        </div>
        <span className="text-white font-bold text-base">
          Admin<span className="text-blue-400">Pro</span>
        </span>
      </div>

      {/* NAV */}
      <nav className="flex-1 p-3 flex flex-col gap-1">
        {NAV.map((n) => (
          <button
            key={n.id}
            onClick={() => setPage(n.id)}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium w-full text-left transition-all
              ${page === n.id
                ? "bg-blue-500/20 text-blue-400"
                : "text-gray-400 hover:bg-[#232c3d] hover:text-white"
              }`}
          >
            <span className="text-base">{n.icon}</span>
            {n.label}
          </button>
        ))}
      </nav>

      {/* FOOTER */}
      <div className="p-3 border-t border-[#232c3d]">
        <div className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-[#232c3d] cursor-pointer">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white text-xs font-bold">
            AJ
          </div>
          <div>
            <div className="text-white text-sm font-semibold">Alex Johnson</div>
            <div className="text-gray-500 text-xs">Super Admin</div>
          </div>
        </div>
      </div>

    </aside>
  );
}

export default Sidebar;