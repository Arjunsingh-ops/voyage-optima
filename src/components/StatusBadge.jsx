export default function StatusBadge({ status, label }) {
  const styles = {
    safe: 'badge-green',
    warning: 'badge-amber',
    danger: 'badge-red',
    info: 'badge-blue',
    success: 'badge-green',
  };

  const dotColors = {
    safe: 'bg-emerald-400',
    warning: 'bg-amber-400',
    danger: 'bg-rose-400',
    info: 'bg-sea-400',
    success: 'bg-emerald-400',
  };

  return (
    <span className={`badge ${styles[status] || 'badge-blue'}`}>
      <span className={`inline-block h-1.5 w-1.5 rounded-full ${dotColors[status] || 'bg-sea-400'}`} />
      {label}
    </span>
  );
}
