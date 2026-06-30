import { useState } from "react";

function Toggle({ on, onToggle }) {
  return (
    <button
      onClick={onToggle}
      className={`w-11 h-6 rounded-full relative transition-all ${on ? "bg-blue-500" : "bg-gray-600"}`}
    >
      <span className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${on ? "left-6" : "left-1"}`} />
    </button>
  );
}

function Settings() {
  const [s, setS] = useState({ emails: true, push: false, twofa: true, api: false });
  const toggle = k => setS(p => ({ ...p, [k]: !p[k] }));

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-black text-white">Settings</h1>
        <p className="text-gray-500 text-sm mt-1">Home › <span className="text-blue-400">Settings</span></p>
      </div>
      <div className="bg-[#1c2333] border border-[#232c3d] rounded-xl p-6">
        {[
          ["emails", "Email Notifications", "Receive updates via email"],
          ["push", "Push Notifications", "Browser push alerts"],
          ["twofa", "Two-Factor Auth", "Extra login security"],
          ["api", "API Access", "Enable API key usage"],
        ].map(([k, l, d]) => (
          <div key={k} className="flex items-center justify-between py-4 border-b border-[#232c3d] last:border-0">
            <div>
              <div className="text-white text-sm font-semibold">{l}</div>
              <div className="text-gray-500 text-xs mt-1">{d}</div>
            </div>
            <Toggle on={s[k]} onToggle={() => toggle(k)} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default Settings;