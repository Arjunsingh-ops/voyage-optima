import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

export default function MetricCard({
  title,
  value,
  unit,
  trend,
  trendValue,
  icon: Icon,
  accentColor = '#0ea5e9',
  delay = 0,
}) {
  const trendColors = {
    up: 'text-emerald-400',
    down: 'text-rose-400',
    neutral: 'text-navy-400',
  };
  const TrendIcon =
    trend === 'up' ? TrendingUp : trend === 'down' ? TrendingDown : Minus;

  return (
    <div
      className="metric-card p-5 animate-fade-in"
      style={{
        '--accent-color': accentColor,
        animationDelay: `${delay}ms`,
      }}
    >
      <div className="mb-4 flex items-center justify-between">
        <div
          className="flex h-10 w-10 items-center justify-center rounded-xl"
          style={{ background: `${accentColor}15` }}
        >
          {Icon && <Icon size={20} style={{ color: accentColor }} />}
        </div>
        {trend && (
          <div className={`flex items-center gap-1 ${trendColors[trend]}`}>
            <TrendIcon size={14} />
            <span className="text-xs font-semibold">{trendValue}</span>
          </div>
        )}
      </div>
      <p className="mb-1 text-xs font-medium uppercase tracking-wider text-navy-400">
        {title}
      </p>
      <div className="flex items-baseline gap-1.5">
        <span className="text-2xl font-bold text-navy-100">{value}</span>
        {unit && <span className="text-sm text-navy-400">{unit}</span>}
      </div>
    </div>
  );
}
