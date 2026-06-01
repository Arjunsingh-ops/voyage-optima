import { Bell, Search, Menu, Globe, Signal } from 'lucide-react';

export default function TopNav({ onMenuToggle }) {
  return (
    <header className="flex h-16 shrink-0 items-center justify-between border-b border-navy-700/30 bg-navy-900/80 px-6 backdrop-blur-xl">
      {/* Left */}
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuToggle}
          className="rounded-lg p-2 text-navy-400 transition-colors hover:bg-navy-800 hover:text-navy-200 lg:hidden"
        >
          <Menu size={20} />
        </button>

        {/* Search */}
        <div className="relative hidden md:block">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-navy-500" />
          <input
            type="text"
            placeholder="Search routes, vessels, ports..."
            className="input-field w-80 pl-10 text-sm"
          />
        </div>
      </div>

      {/* Right */}
      <div className="flex items-center gap-3">
        {/* Live Data Status */}
        <div className="hidden items-center gap-2 rounded-lg border border-navy-700/30 bg-navy-800/50 px-3 py-1.5 sm:flex">
          <Signal size={13} className="text-emerald-400" />
          <span className="text-xs font-medium text-emerald-400">Live Data</span>
        </div>

        {/* UTC Clock */}
        <div className="hidden items-center gap-2 rounded-lg border border-navy-700/30 bg-navy-800/50 px-3 py-1.5 sm:flex">
          <Globe size={13} className="text-navy-400" />
          <span className="font-mono text-xs text-navy-300">
            {new Date().toISOString().slice(11, 19)} UTC
          </span>
        </div>

        {/* Notifications */}
        <button className="relative rounded-lg p-2 text-navy-400 transition-colors hover:bg-navy-800 hover:text-navy-200">
          <Bell size={18} />
          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-rose-500" />
        </button>

        {/* User */}
        <div className="flex items-center gap-3 rounded-lg border border-navy-700/30 bg-navy-800/40 px-3 py-1.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-sea-500 to-teal-500 text-xs font-bold text-white">
            CP
          </div>
          <div className="hidden sm:block">
            <p className="text-sm font-semibold text-navy-100">Capt. Petrov</p>
            <p className="text-[11px] text-navy-400">Fleet Manager</p>
          </div>
        </div>
      </div>
    </header>
  );
}
