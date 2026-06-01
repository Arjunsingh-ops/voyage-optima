import { NavLink, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Navigation,
  GitCompareArrows,
  DollarSign,
  Clock,
  Ship,
  Settings,
  ChevronLeft,
  ChevronRight,
  Anchor,
} from 'lucide-react';

const navItems = [
  { path: '/', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/weather-routing', label: 'Weather Routing', icon: Navigation },
  { path: '/route-comparison', label: 'Route Comparison', icon: GitCompareArrows },
  { path: '/voyage-cost', label: 'Voyage Cost', icon: DollarSign },
  { path: '/laycan-risk', label: 'Laycan Risk', icon: Clock },
  { path: '/vessel-management', label: 'Vessel Management', icon: Ship },
  { path: '/settings', label: 'Settings', icon: Settings },
];

export default function Sidebar({ collapsed, onToggle }) {
  const location = useLocation();

  return (
    <aside
      className={`relative flex flex-col border-r border-navy-700/30 bg-navy-900 transition-all duration-300 ease-in-out ${
        collapsed ? 'w-[72px]' : 'w-[260px]'
      }`}
    >
      {/* Brand */}
      <div className="flex h-16 items-center gap-3 border-b border-navy-700/30 px-4">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-sea-500 to-teal-500">
          <Anchor size={18} className="text-white" />
        </div>
        {!collapsed && (
          <div className="animate-fade-in overflow-hidden">
            <h1 className="text-base font-bold tracking-tight text-navy-100">
              VoyageOptima
            </h1>
            <p className="text-[10px] font-medium uppercase tracking-widest text-navy-400">
              Maritime Platform
            </p>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="mt-4 flex-1 space-y-1 px-3">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={`sidebar-link ${isActive ? 'active' : ''}`}
              title={collapsed ? item.label : undefined}
            >
              <Icon size={20} className="shrink-0" />
              {!collapsed && (
                <span className="animate-fade-in truncate">{item.label}</span>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* Voyage Status */}
      {!collapsed && (
        <div className="mx-3 mb-4 animate-fade-in rounded-xl border border-navy-700/30 bg-navy-800/40 p-4">
          <div className="mb-2 flex items-center gap-2">
            <div className="pulse-dot pulse-dot-green h-2 w-2 rounded-full bg-emerald-500" />
            <span className="text-xs font-semibold text-emerald-400">Active Voyage</span>
          </div>
          <p className="mb-1 text-sm font-medium text-navy-100">
            Rotterdam → Singapore
          </p>
          <p className="text-xs text-navy-400">ETA: 28 Jun 2026 · 14:30 UTC</p>
          <div className="mt-3">
            <div className="progress-bar">
              <div
                className="progress-bar-fill bg-gradient-to-r from-sea-500 to-teal-500"
                style={{ width: '68%' }}
              />
            </div>
            <p className="mt-1 text-right text-[11px] font-mono text-navy-400">68% complete</p>
          </div>
        </div>
      )}

      {/* Toggle Button */}
      <button
        onClick={onToggle}
        className="absolute -right-3 top-20 z-10 flex h-6 w-6 items-center justify-center rounded-full border border-navy-700/40 bg-navy-800 text-navy-300 shadow-lg transition-colors hover:bg-navy-700 hover:text-sea-400"
      >
        {collapsed ? <ChevronRight size={12} /> : <ChevronLeft size={12} />}
      </button>
    </aside>
  );
}
