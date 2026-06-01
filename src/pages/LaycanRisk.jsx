import {
  Clock,
  CalendarCheck,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Gauge,
  Ship,
  TrendingUp,
  ArrowRight,
  Info,
  Zap,
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import MetricCard from '../components/MetricCard';
import PageHeader from '../components/PageHeader';
import StatusBadge from '../components/StatusBadge';
import { useSimulatedLoading } from '../hooks/useMapData';
import { DashboardSkeleton } from '../components/Skeletons';
import { laycanData } from '../utils/mockData';

export default function LaycanRisk() {
  const loading = useSimulatedLoading(600);

  if (loading) return <DashboardSkeleton />;

  const { laycanWindow, currentETA, delayRisk, bufferDays, recommendation, scenarios, timeline } = laycanData;

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader
        title="Laycan Risk Analysis"
        subtitle="Assess arrival timing against contractual laycan windows"
      />

      {/* Top Metrics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          title="Laycan Window"
          value={`${laycanWindow.start.slice(4, 10)} – ${laycanWindow.end.slice(4, 10)}`}
          icon={CalendarCheck}
          accentColor="#0ea5e9"
        />
        <MetricCard
          title="Current ETA"
          value="Jun 28"
          unit="14:30 UTC"
          icon={Clock}
          accentColor="#14b8a6"
        />
        <MetricCard
          title="Delay Risk"
          value={`${delayRisk}`}
          unit="%"
          trend="down"
          trendValue="-3%"
          icon={AlertTriangle}
          accentColor="#f59e0b"
        />
        <MetricCard
          title="Buffer Days"
          value={`${bufferDays}`}
          unit="days"
          trend="up"
          trendValue="Comfortable"
          icon={CheckCircle}
          accentColor="#10b981"
        />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Laycan Timeline */}
        <div className="glass-card col-span-2 p-5">
          <h3 className="mb-1 text-sm font-semibold text-navy-100">Voyage Timeline</h3>
          <p className="mb-5 text-xs text-navy-400">Key milestones relative to the laycan window</p>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-5 top-0 h-full w-0.5 bg-gradient-to-b from-sea-500/50 via-teal-500/50 to-navy-700/30" />

            <div className="space-y-0">
              {timeline.map((item, i) => {
                const colors = {
                  milestone: { bg: 'bg-sea-500/15', dot: 'bg-sea-500', text: 'text-sea-400' },
                  waypoint: { bg: 'bg-navy-700/20', dot: 'bg-navy-400', text: 'text-navy-300' },
                  laycan: { bg: 'bg-emerald-500/10', dot: 'bg-emerald-500', text: 'text-emerald-400' },
                  eta: { bg: 'bg-teal-500/10', dot: 'bg-teal-500', text: 'text-teal-400' },
                };
                const c = colors[item.type] || colors.waypoint;

                return (
                  <div key={i} className="relative flex items-start gap-4 pb-6">
                    <div className={`relative z-10 mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${c.bg}`}>
                      <div className={`h-3 w-3 rounded-full ${c.dot}`} />
                    </div>
                    <div className="pt-1.5">
                      <p className={`text-sm font-semibold ${c.text}`}>{item.event}</p>
                      <p className="text-xs text-navy-400">{item.date}, 2026</p>
                    </div>
                    {item.type === 'laycan' && (
                      <StatusBadge status="success" label="Laycan" />
                    )}
                    {item.type === 'eta' && (
                      <StatusBadge status="info" label="ETA" />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Recommendation + Delay Risk Bar */}
        <div className="space-y-4">
          {/* Recommendation Card */}
          <div className="glass-card border-emerald-500/20 p-5">
            <div className="mb-3 flex items-center gap-2">
              <Zap size={16} className="text-emerald-400" />
              <h3 className="text-sm font-semibold text-navy-100">Recommendation</h3>
            </div>
            <p className="text-sm leading-relaxed text-navy-300">{recommendation}</p>
            <div className="mt-4 flex items-center gap-2">
              <CheckCircle size={14} className="text-emerald-400" />
              <span className="text-xs font-semibold text-emerald-400">
                ETA is within laycan window
              </span>
            </div>
          </div>

          {/* Delay Risk Gauge */}
          <div className="glass-card p-5">
            <h3 className="mb-3 text-sm font-semibold text-navy-100">Delay Risk Assessment</h3>
            <div className="relative mx-auto h-36 w-36">
              <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
                <circle cx="60" cy="60" r="50" fill="none" stroke="#1e3a5f30" strokeWidth="10" />
                <circle
                  cx="60" cy="60" r="50" fill="none"
                  stroke="url(#riskGradient)"
                  strokeWidth="10"
                  strokeLinecap="round"
                  strokeDasharray={`${(delayRisk / 100) * 314} 314`}
                />
                <defs>
                  <linearGradient id="riskGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#10b981" />
                    <stop offset="100%" stopColor="#f59e0b" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-bold text-navy-100">{delayRisk}%</span>
                <span className="text-xs text-navy-400">Risk Level</span>
              </div>
            </div>
            <div className="mt-3 flex justify-center">
              <StatusBadge status="safe" label="Low Risk" />
            </div>
          </div>
        </div>
      </div>

      {/* Scenario Analysis */}
      <div className="glass-card p-5">
        <h3 className="mb-1 text-sm font-semibold text-navy-100">Scenario Analysis</h3>
        <p className="mb-4 text-xs text-navy-400">Compare different speed and weather scenarios against the laycan window</p>
        <table className="maritime-table">
          <thead>
            <tr>
              <th>Scenario</th>
              <th>ETA</th>
              <th>Speed</th>
              <th>Fuel Consumption</th>
              <th>Delay Risk</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {scenarios.map((s, i) => (
              <tr key={i}>
                <td className="font-medium text-navy-200">{s.name}</td>
                <td className="font-mono text-navy-300">{s.eta}</td>
                <td className="font-mono text-navy-300">{s.speed}</td>
                <td className="font-mono text-navy-300">{s.fuel}</td>
                <td>
                  <div className="flex items-center gap-2">
                    <div className="progress-bar w-20">
                      <div
                        className={`progress-bar-fill ${
                          s.risk <= 20
                            ? 'bg-emerald-500'
                            : s.risk <= 50
                            ? 'bg-amber-500'
                            : 'bg-rose-500'
                        }`}
                        style={{ width: `${s.risk}%` }}
                      />
                    </div>
                    <span className="font-mono text-xs text-navy-300">{s.risk}%</span>
                  </div>
                </td>
                <td>
                  <StatusBadge status={s.status} label={s.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
