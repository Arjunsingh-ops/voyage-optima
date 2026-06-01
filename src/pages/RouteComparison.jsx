import { useState } from 'react';
import {
  GitCompareArrows,
  Route as RouteIcon,
  Clock,
  Fuel,
  DollarSign,
  CloudRain,
  CalendarCheck,
  Leaf,
  CheckCircle,
  XCircle,
  ArrowRight,
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  AreaChart,
  Area,
  Legend,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from 'recharts';
import PageHeader from '../components/PageHeader';
import StatusBadge from '../components/StatusBadge';
import { useSimulatedLoading } from '../hooks/useMapData';
import { DashboardSkeleton } from '../components/Skeletons';
import {
  routeComparisonData,
  comparisonFuelTrend,
  comparisonCostBreakdown,
  speedConsumptionData,
} from '../utils/mockData';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="glass-card px-4 py-3 text-xs">
      <p className="mb-1 font-semibold text-navy-200">{label}</p>
      {payload.map((item, i) => (
        <p key={i} style={{ color: item.color }} className="flex items-center gap-2">
          <span className="inline-block h-2 w-2 rounded-full" style={{ background: item.color }} />
          {item.name}: <span className="font-mono font-semibold">{typeof item.value === 'number' && item.value > 1000 ? `$${(item.value / 1000).toFixed(0)}K` : item.value}</span>
        </p>
      ))}
    </div>
  );
};

function ComparisonCard({ route, label, color, recommended }) {
  const items = [
    { label: 'Distance', value: route.distance, icon: RouteIcon },
    { label: 'ETA', value: route.eta, icon: Clock },
    { label: 'Fuel', value: route.fuel, icon: Fuel },
    { label: 'Cost', value: route.cost, icon: DollarSign },
    { label: 'CO₂', value: route.co2, icon: Leaf },
  ];

  return (
    <div
      className="glass-card relative overflow-hidden p-5"
      style={{ borderColor: recommended ? `${color}30` : undefined }}
    >
      {recommended && (
        <div className="absolute right-0 top-0 rounded-bl-lg bg-gradient-to-r from-emerald-600 to-teal-500 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
          Recommended
        </div>
      )}
      <div className="mb-4 flex items-center gap-3">
        <div
          className="flex h-10 w-10 items-center justify-center rounded-xl"
          style={{ background: `${color}15` }}
        >
          <RouteIcon size={20} style={{ color }} />
        </div>
        <div>
          <p className="text-sm font-bold text-navy-100">{label}</p>
          <p className="text-xs text-navy-400">{route.name}</p>
        </div>
      </div>

      <div className="space-y-2.5">
        {items.map((item) => (
          <div
            key={item.label}
            className="flex items-center justify-between rounded-lg bg-navy-800/30 px-3 py-2.5"
          >
            <span className="flex items-center gap-2 text-xs text-navy-400">
              <item.icon size={13} />
              {item.label}
            </span>
            <span className="font-mono text-xs font-semibold text-navy-100">{item.value}</span>
          </div>
        ))}
      </div>

      {/* Risk meters */}
      <div className="mt-4 space-y-3">
        <div>
          <div className="mb-1 flex items-center justify-between text-xs">
            <span className="text-navy-400">Weather Risk</span>
            <span className={`font-mono font-semibold ${route.weatherRisk > 25 ? 'text-amber-400' : 'text-emerald-400'}`}>
              {route.weatherRisk}%
            </span>
          </div>
          <div className="progress-bar">
            <div
              className={`progress-bar-fill ${route.weatherRisk > 25 ? 'bg-gradient-to-r from-amber-500 to-rose-500' : 'bg-gradient-to-r from-emerald-500 to-teal-500'}`}
              style={{ width: `${route.weatherRisk}%` }}
            />
          </div>
        </div>
        <div>
          <div className="mb-1 flex items-center justify-between text-xs">
            <span className="text-navy-400">Laycan Compliance</span>
            <span className="font-mono font-semibold text-emerald-400">{route.laycanCompliance}%</span>
          </div>
          <div className="progress-bar">
            <div
              className="progress-bar-fill bg-gradient-to-r from-emerald-500 to-teal-500"
              style={{ width: `${route.laycanCompliance}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

const radarData = [
  { metric: 'Safety', routeA: 68, routeB: 88 },
  { metric: 'Speed', routeA: 85, routeB: 72 },
  { metric: 'Fuel Eff.', routeA: 70, routeB: 85 },
  { metric: 'Cost', routeA: 65, routeB: 80 },
  { metric: 'Laycan', routeA: 98, routeB: 95 },
  { metric: 'Emissions', routeA: 62, routeB: 82 },
];

export default function RouteComparison() {
  const loading = useSimulatedLoading(600);
  const { routeA, routeB } = routeComparisonData;

  if (loading) return <DashboardSkeleton />;

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader
        title="Route Comparison"
        subtitle="Compare routing options side-by-side to find the optimal voyage plan"
      >
        <button className="btn-secondary">
          <GitCompareArrows size={16} />
          Add Route
        </button>
      </PageHeader>

      {/* Comparison Cards */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <ComparisonCard route={routeA} label="Route A" color="#0ea5e9" />
        <ComparisonCard route={routeB} label="Route B" color="#14b8a6" recommended />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Fuel Trend Comparison */}
        <div className="glass-card p-5">
          <h3 className="mb-1 text-sm font-semibold text-navy-100">Fuel Consumption Trend</h3>
          <p className="mb-4 text-xs text-navy-400">Daily comparison across routes</p>
          <ResponsiveContainer width="100%" height={240}>
            <AreaChart data={comparisonFuelTrend}>
              <defs>
                <linearGradient id="cmpA" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#0ea5e9" stopOpacity={0.25} />
                  <stop offset="100%" stopColor="#0ea5e9" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="cmpB" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#14b8a6" stopOpacity={0.25} />
                  <stop offset="100%" stopColor="#14b8a6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="routeA" name="Route A" stroke="#0ea5e9" strokeWidth={2} fill="url(#cmpA)" />
              <Area type="monotone" dataKey="routeB" name="Route B" stroke="#14b8a6" strokeWidth={2} fill="url(#cmpB)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Cost Breakdown Comparison */}
        <div className="glass-card p-5">
          <h3 className="mb-1 text-sm font-semibold text-navy-100">Cost Breakdown</h3>
          <p className="mb-4 text-xs text-navy-400">Category-wise comparison</p>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={comparisonCostBreakdown} barGap={2}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="category" />
              <YAxis />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="routeA" name="Route A" fill="#0ea5e9" radius={[4, 4, 0, 0]} barSize={16} />
              <Bar dataKey="routeB" name="Route B" fill="#14b8a6" radius={[4, 4, 0, 0]} barSize={16} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Speed vs Consumption */}
        <div className="glass-card p-5">
          <h3 className="mb-1 text-sm font-semibold text-navy-100">Speed vs Consumption</h3>
          <p className="mb-4 text-xs text-navy-400">Vessel performance curve</p>
          <ResponsiveContainer width="100%" height={240}>
            <LineChart data={speedConsumptionData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="speed" label={{ value: 'Speed (kts)', position: 'bottom', offset: -5, fill: '#5a8ab5', fontSize: 11 }} />
              <YAxis label={{ value: 'MT/day', angle: -90, position: 'insideLeft', fill: '#5a8ab5', fontSize: 11 }} />
              <Tooltip content={<CustomTooltip />} />
              <Line
                type="monotone"
                dataKey="consumption"
                name="Consumption"
                stroke="#f59e0b"
                strokeWidth={2.5}
                dot={{ r: 4, fill: '#f59e0b', strokeWidth: 0 }}
                activeDot={{ r: 6, stroke: '#f59e0b', strokeWidth: 2, fill: '#0f2038' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Radar Chart & Summary */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="glass-card p-5">
          <h3 className="mb-1 text-sm font-semibold text-navy-100">Performance Radar</h3>
          <p className="mb-4 text-xs text-navy-400">Multi-factor route scoring</p>
          <ResponsiveContainer width="100%" height={280}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="#1e3a5f40" />
              <PolarAngleAxis dataKey="metric" />
              <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
              <Radar name="Route A" dataKey="routeA" stroke="#0ea5e9" fill="#0ea5e9" fillOpacity={0.15} strokeWidth={2} />
              <Radar name="Route B" dataKey="routeB" stroke="#14b8a6" fill="#14b8a6" fillOpacity={0.15} strokeWidth={2} />
              <Tooltip content={<CustomTooltip />} />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        <div className="glass-card col-span-2 p-5">
          <h3 className="mb-1 text-sm font-semibold text-navy-100">Comparison Summary</h3>
          <p className="mb-4 text-xs text-navy-400">Key differences between routes</p>
          <table className="maritime-table">
            <thead>
              <tr>
                <th>Metric</th>
                <th>Route A (Great Circle)</th>
                <th>Route B (Weather Opt.)</th>
                <th>Advantage</th>
              </tr>
            </thead>
            <tbody>
              {[
                { metric: 'Distance', a: routeA.distance, b: routeB.distance, winner: 'A' },
                { metric: 'ETA', a: routeA.eta, b: routeB.eta, winner: 'A' },
                { metric: 'Fuel', a: routeA.fuel, b: routeB.fuel, winner: 'B' },
                { metric: 'Total Cost', a: routeA.cost, b: routeB.cost, winner: 'B' },
                { metric: 'Weather Risk', a: `${routeA.weatherRisk}%`, b: `${routeB.weatherRisk}%`, winner: 'B' },
                { metric: 'CO₂ Emissions', a: routeA.co2, b: routeB.co2, winner: 'B' },
                { metric: 'Laycan', a: `${routeA.laycanCompliance}%`, b: `${routeB.laycanCompliance}%`, winner: 'A' },
              ].map((row) => (
                <tr key={row.metric}>
                  <td className="font-medium text-navy-200">{row.metric}</td>
                  <td className={row.winner === 'A' ? 'font-semibold text-sea-400' : 'text-navy-300'}>
                    {row.a}
                  </td>
                  <td className={row.winner === 'B' ? 'font-semibold text-teal-400' : 'text-navy-300'}>
                    {row.b}
                  </td>
                  <td>
                    <StatusBadge
                      status={row.winner === 'B' ? 'success' : 'info'}
                      label={`Route ${row.winner}`}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
