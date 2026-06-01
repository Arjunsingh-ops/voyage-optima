import {
  DollarSign,
  Fuel,
  Anchor,
  Shield,
  Users,
  TrendingDown,
  Download,
  Filter,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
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
import { useSimulatedLoading } from '../hooks/useMapData';
import { DashboardSkeleton } from '../components/Skeletons';
import { voyageCostData, costBreakdownData } from '../utils/mockData';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="glass-card px-4 py-3 text-xs">
      <p className="mb-1 font-semibold text-navy-200">{label}</p>
      {payload.map((item, i) => (
        <p key={i} style={{ color: item.color }} className="flex items-center gap-2">
          <span className="inline-block h-2 w-2 rounded-full" style={{ background: item.color }} />
          {item.name}: <span className="font-mono font-semibold">${(item.value / 1000).toFixed(1)}K</span>
        </p>
      ))}
    </div>
  );
};

export default function VoyageCost() {
  const loading = useSimulatedLoading(600);

  if (loading) return <DashboardSkeleton />;

  const topMetrics = [
    { title: 'Total Voyage Cost', value: voyageCostData.totalCost, icon: DollarSign, color: '#0ea5e9' },
    { title: 'Fuel Cost', value: voyageCostData.fuelCost, icon: Fuel, color: '#14b8a6' },
    { title: 'Port Charges', value: voyageCostData.portCost, icon: Anchor, color: '#f59e0b' },
    { title: 'Insurance', value: voyageCostData.insuranceCost, icon: Shield, color: '#ef4444' },
    { title: 'Cost / NM', value: voyageCostData.costPerNM, icon: TrendingDown, color: '#8b5cf6' },
    { title: 'Cost / Day', value: voyageCostData.costPerDay, icon: Users, color: '#ec4899' },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader
        title="Voyage Cost Analysis"
        subtitle="Detailed breakdown of voyage expenses and cost optimization insights"
      >
        <button className="btn-secondary">
          <Filter size={16} />
          Filter
        </button>
        <button className="btn-primary">
          <Download size={16} />
          Export Report
        </button>
      </PageHeader>

      {/* Top Metrics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        {topMetrics.map((m, i) => (
          <MetricCard key={m.title} {...m} delay={i * 80} />
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Daily Cost Stacked Area */}
        <div className="glass-card col-span-2 p-5">
          <h3 className="mb-1 text-sm font-semibold text-navy-100">Daily Cost Breakdown</h3>
          <p className="mb-4 text-xs text-navy-400">Stacked view of daily voyage expenses</p>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={voyageCostData.dailyCosts}>
              <defs>
                <linearGradient id="dcFuel" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#0ea5e9" stopOpacity={0.4} />
                  <stop offset="100%" stopColor="#0ea5e9" stopOpacity={0.05} />
                </linearGradient>
                <linearGradient id="dcPort" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#f59e0b" stopOpacity={0.4} />
                  <stop offset="100%" stopColor="#f59e0b" stopOpacity={0.05} />
                </linearGradient>
                <linearGradient id="dcOther" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#8b5cf6" stopOpacity={0.4} />
                  <stop offset="100%" stopColor="#8b5cf6" stopOpacity={0.05} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="fuel" name="Fuel" stackId="1" stroke="#0ea5e9" fill="url(#dcFuel)" />
              <Area type="monotone" dataKey="port" name="Port" stackId="1" stroke="#f59e0b" fill="url(#dcPort)" />
              <Area type="monotone" dataKey="other" name="Other" stackId="1" stroke="#8b5cf6" fill="url(#dcOther)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Cost Pie */}
        <div className="glass-card p-5">
          <h3 className="mb-1 text-sm font-semibold text-navy-100">Cost Distribution</h3>
          <p className="mb-4 text-xs text-navy-400">Percentage by category</p>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={costBreakdownData}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={75}
                paddingAngle={3}
                dataKey="value"
              >
                {costBreakdownData.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-2 space-y-1.5">
            {costBreakdownData.map((item) => (
              <div key={item.name} className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-sm" style={{ background: item.color }} />
                  <span className="text-navy-300">{item.name}</span>
                </span>
                <span className="font-mono font-semibold text-navy-200">${(item.value / 1000).toFixed(0)}K</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Fuel Price Trend */}
      <div className="glass-card p-5">
        <h3 className="mb-1 text-sm font-semibold text-navy-100">Bunker Fuel Price Trend</h3>
        <p className="mb-4 text-xs text-navy-400">VLSFO and LSMGO prices (USD/MT) over the past 6 months</p>
        <ResponsiveContainer width="100%" height={240}>
          <LineChart data={voyageCostData.fuelPrices}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis domain={['auto', 'auto']} />
            <Tooltip />
            <Line type="monotone" dataKey="vlsfo" name="VLSFO" stroke="#0ea5e9" strokeWidth={2.5} dot={{ r: 4, fill: '#0ea5e9' }} />
            <Line type="monotone" dataKey="lsmgo" name="LSMGO" stroke="#14b8a6" strokeWidth={2.5} dot={{ r: 4, fill: '#14b8a6' }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
