import { useState } from 'react';
import {
  Route as RouteIcon,
  Clock,
  CloudRain,
  Fuel,
  DollarSign,
  CalendarCheck,
  Ship,
  TrendingUp,
  Anchor,
  AlertTriangle,
  Navigation,
  ArrowRight,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import MetricCard from '../components/MetricCard';
import PageHeader from '../components/PageHeader';
import StatusBadge from '../components/StatusBadge';
import { DashboardSkeleton } from '../components/Skeletons';
import { useSimulatedLoading } from '../hooks/useMapData';
import {
  dashboardMetrics,
  fuelTrendData,
  costBreakdownData,
  weatherAlerts,
  recentVoyages,
} from '../utils/mockData';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="glass-card px-4 py-3 text-xs">
      <p className="mb-1 font-semibold text-navy-200">{label}</p>
      {payload.map((item, i) => (
        <p key={i} style={{ color: item.color }} className="flex items-center gap-2">
          <span className="inline-block h-2 w-2 rounded-full" style={{ background: item.color }} />
          {item.name}: <span className="font-mono font-semibold">{item.value}</span>
        </p>
      ))}
    </div>
  );
};

export default function Dashboard() {
  const loading = useSimulatedLoading(600);

  if (loading) return <DashboardSkeleton />;

  const metrics = [
    { ...dashboardMetrics.totalDistance, title: 'Total Distance', icon: RouteIcon, color: '#0ea5e9' },
    { ...dashboardMetrics.eta, title: 'ETA', icon: Clock, color: '#14b8a6' },
    { ...dashboardMetrics.weatherRisk, title: 'Weather Risk', icon: CloudRain, color: '#f59e0b' },
    { ...dashboardMetrics.fuelConsumption, title: 'Fuel Consumption', icon: Fuel, color: '#8b5cf6' },
    { ...dashboardMetrics.voyageCost, title: 'Voyage Cost', icon: DollarSign, color: '#ef4444' },
    { ...dashboardMetrics.laycanStatus, title: 'Laycan Status', icon: CalendarCheck, color: '#10b981' },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Fleet Operations Dashboard"
        subtitle="Real-time monitoring of active voyages and fleet performance"
      >
        <button className="btn-primary">
          <Navigation size={16} />
          New Voyage
        </button>
      </PageHeader>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        {metrics.map((m, i) => (
          <MetricCard
            key={m.title}
            title={m.title}
            value={m.value}
            unit={m.unit}
            trend={m.trend}
            trendValue={m.trendValue}
            icon={m.icon}
            accentColor={m.color}
            delay={i * 80}
          />
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Fuel Trend */}
        <div className="glass-card col-span-2 p-5">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="text-sm font-semibold text-navy-100">Fuel Consumption Trend</h3>
              <p className="text-xs text-navy-400">Daily consumption vs optimized plan</p>
            </div>
            <div className="flex items-center gap-4 text-xs">
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-sea-500" /> Actual
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-teal-500" /> Optimized
              </span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={fuelTrendData}>
              <defs>
                <linearGradient id="fuelActual" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#0ea5e9" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#0ea5e9" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="fuelOptimized" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#14b8a6" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#14b8a6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip content={<CustomTooltip />} />
              <Area
                type="monotone"
                dataKey="consumption"
                name="Actual"
                stroke="#0ea5e9"
                strokeWidth={2}
                fill="url(#fuelActual)"
              />
              <Area
                type="monotone"
                dataKey="optimized"
                name="Optimized"
                stroke="#14b8a6"
                strokeWidth={2}
                fill="url(#fuelOptimized)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Cost Breakdown */}
        <div className="glass-card p-5">
          <h3 className="mb-1 text-sm font-semibold text-navy-100">Cost Breakdown</h3>
          <p className="mb-4 text-xs text-navy-400">Total voyage expenses by category</p>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={costBreakdownData}
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={80}
                paddingAngle={3}
                dataKey="value"
              >
                {costBreakdownData.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-2 space-y-2">
            {costBreakdownData.map((item) => (
              <div key={item.name} className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-2">
                  <span
                    className="h-2.5 w-2.5 rounded-sm"
                    style={{ background: item.color }}
                  />
                  <span className="text-navy-300">{item.name}</span>
                </span>
                <span className="font-mono font-semibold text-navy-200">
                  ${(item.value / 1000).toFixed(0)}K
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Weather Alerts */}
        <div className="glass-card p-5">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <AlertTriangle size={16} className="text-amber-400" />
              <h3 className="text-sm font-semibold text-navy-100">Active Weather Alerts</h3>
            </div>
            <StatusBadge status="warning" label={`${weatherAlerts.length} Active`} />
          </div>
          <div className="space-y-3">
            {weatherAlerts.map((alert) => (
              <div
                key={alert.id}
                className="flex items-center justify-between rounded-xl border border-navy-700/20 bg-navy-800/30 p-4 transition-colors hover:border-navy-700/40"
              >
                <div className="flex items-center gap-3">
                  <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                    alert.severity === 'danger' ? 'bg-rose-500/10' : 'bg-amber-500/10'
                  }`}>
                    <CloudRain
                      size={18}
                      className={alert.severity === 'danger' ? 'text-rose-400' : 'text-amber-400'}
                    />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-navy-100">{alert.type}</p>
                    <p className="text-xs text-navy-400">
                      {alert.region} · Wind {alert.wind} · Waves {alert.waves}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <StatusBadge status={alert.severity} label={alert.impact} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Voyages */}
        <div className="glass-card p-5">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Ship size={16} className="text-sea-400" />
              <h3 className="text-sm font-semibold text-navy-100">Recent Voyages</h3>
            </div>
            <button className="text-xs font-medium text-sea-400 transition-colors hover:text-sea-300">
              View All →
            </button>
          </div>
          <div className="space-y-3">
            {recentVoyages.map((voyage) => (
              <div
                key={voyage.id}
                className="flex items-center justify-between rounded-xl border border-navy-700/20 bg-navy-800/30 p-4 transition-colors hover:border-navy-700/40"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-sea-500/10">
                    <Anchor size={18} className="text-sea-400" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-navy-100">{voyage.route}</p>
                    <p className="text-xs text-navy-400">
                      {voyage.vessel} · {voyage.distance}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-sm font-semibold text-navy-200">{voyage.cost}</span>
                  <StatusBadge
                    status={
                      voyage.status === 'active'
                        ? 'info'
                        : voyage.status === 'completed'
                        ? 'success'
                        : 'warning'
                    }
                    label={voyage.status}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
