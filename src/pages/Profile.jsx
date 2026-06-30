function Profile() {
  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-black text-white">Profile</h1>
        <p className="text-gray-500 text-sm mt-1">Home › <span className="text-blue-400">Profile</span></p>
      </div>
      <div className="bg-[#1c2333] border border-[#232c3d] rounded-xl p-8 flex items-center gap-7 mb-6">
        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white text-3xl font-black">
          AJ
        </div>
        <div>
          <h2 className="text-white text-xl font-black">Alex Johnson</h2>
          <p className="text-gray-500 text-sm mt-1">Super Administrator · alex@adminpro.io</p>
          <div className="flex gap-6 mt-4">
            {[["142", "Tasks"], ["38", "Reports"], ["5", "Teams"]].map(([v, l]) => (
              <div key={l} className="text-center">
                <div className="text-white font-black text-lg font-mono">{v}</div>
                <div className="text-gray-500 text-xs">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;