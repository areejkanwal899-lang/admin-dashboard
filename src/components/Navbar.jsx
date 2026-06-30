function Navbar({ dark, setDark }) {
  return (
    <header className="h-15 bg-[#161b27] border-b border-[#232c3d] flex items-center px-6 gap-4 sticky top-0 z-40">
      
      {/* SEARCH */}
      <div className="flex items-center gap-2 bg-[#0f1117] border border-[#232c3d] rounded-lg px-4 py-2 flex-1 max-w-sm">
        <span className="text-gray-500">🔍</span>
        <input
          placeholder="Search anything…"
          className="bg-transparent outline-none text-white text-sm flex-1 placeholder-gray-600"
        />
      </div>

      {/* RIGHT SIDE */}
      <div className="ml-auto flex items-center gap-3">
        <button
          onClick={() => setDark(d => !d)}
          className="px-3 py-2 rounded-lg border border-[#232c3d] text-gray-400 text-sm hover:bg-[#232c3d]"
        >
          {dark ? "☀️ Light" : "🌙 Dark"}
        </button>
        <button className="w-9 h-9 rounded-lg border border-[#232c3d] flex items-center justify-center text-gray-400 hover:bg-[#232c3d] relative">
          🔔
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>
        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white text-xs font-bold cursor-pointer">
          AJ
        </div>
      </div>

    </header>
  );
}

export default Navbar;