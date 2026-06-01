import { useState } from 'react';
import {
  Ship,
  Plus,
  Search,
  Filter,
  MoreVertical,
  MapPin,
  Fuel,
  Anchor,
  Gauge,
  Calendar,
  Eye,
} from 'lucide-react';
import PageHeader from '../components/PageHeader';
import StatusBadge from '../components/StatusBadge';
import { useSimulatedLoading } from '../hooks/useMapData';
import { DashboardSkeleton } from '../components/Skeletons';
import { vessels } from '../utils/mockData';

export default function VesselManagement() {
  const loading = useSimulatedLoading(500);
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState('table');

  const filteredVessels = vessels.filter(
    (v) =>
      v.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      v.imo.includes(searchTerm) ||
      v.type.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) return <DashboardSkeleton />;

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader
        title="Vessel Management"
        subtitle="Monitor and manage your fleet's vessels"
      >
        <button className="btn-primary">
          <Plus size={16} />
          Add Vessel
        </button>
      </PageHeader>

      {/* Search & Filter Bar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-navy-500" />
          <input
            type="text"
            placeholder="Search by name, IMO, or type..."
            className="input-field w-72 pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-2">
          <button className="btn-secondary">
            <Filter size={14} />
            Filter
          </button>
          <div className="flex rounded-lg border border-navy-700/30 bg-navy-800/40 p-0.5">
            <button
              onClick={() => setViewMode('table')}
              className={`tab-btn ${viewMode === 'table' ? 'active' : ''}`}
            >
              Table
            </button>
            <button
              onClick={() => setViewMode('cards')}
              className={`tab-btn ${viewMode === 'cards' ? 'active' : ''}`}
            >
              Cards
            </button>
          </div>
        </div>
      </div>

      {/* Fleet Stats */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {[
          { label: 'Total Vessels', value: vessels.length, color: '#0ea5e9' },
          { label: 'At Sea', value: vessels.filter((v) => v.status === 'At Sea').length, color: '#14b8a6' },
          { label: 'In Port', value: vessels.filter((v) => v.status === 'In Port').length, color: '#f59e0b' },
          { label: 'At Anchor', value: vessels.filter((v) => v.status === 'At Anchor').length, color: '#8b5cf6' },
        ].map((stat) => (
          <div key={stat.label} className="glass-card p-4 text-center">
            <p className="text-2xl font-bold text-navy-100">{stat.value}</p>
            <p className="text-xs text-navy-400">{stat.label}</p>
            <div className="mx-auto mt-2 h-1 w-12 rounded" style={{ background: stat.color }} />
          </div>
        ))}
      </div>

      {/* Table View */}
      {viewMode === 'table' ? (
        <div className="glass-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="maritime-table">
              <thead>
                <tr>
                  <th>Vessel</th>
                  <th>IMO</th>
                  <th>Type</th>
                  <th>DWT</th>
                  <th>Flag</th>
                  <th>Status</th>
                  <th>Speed</th>
                  <th>Position</th>
                  <th>Fuel ROB</th>
                  <th>ETA</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {filteredVessels.map((v) => (
                  <tr key={v.id}>
                    <td>
                      <div className="flex items-center gap-2">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-sea-500/10">
                          <Ship size={14} className="text-sea-400" />
                        </div>
                        <span className="font-semibold text-navy-100">{v.name}</span>
                      </div>
                    </td>
                    <td className="font-mono text-navy-300">{v.imo}</td>
                    <td className="text-navy-300">{v.type}</td>
                    <td className="font-mono text-navy-300">{v.dwt}</td>
                    <td className="text-lg">{v.flag}</td>
                    <td>
                      <StatusBadge
                        status={
                          v.status === 'At Sea'
                            ? 'info'
                            : v.status === 'In Port'
                            ? 'success'
                            : 'warning'
                        }
                        label={v.status}
                      />
                    </td>
                    <td className="font-mono text-navy-300">{v.speed}</td>
                    <td className="text-navy-300">{v.position}</td>
                    <td className="font-mono text-navy-300">{v.fuelROB}</td>
                    <td className="font-mono text-navy-300">{v.eta}</td>
                    <td>
                      <button className="rounded-lg p-1.5 text-navy-400 transition-colors hover:bg-navy-800 hover:text-navy-200">
                        <Eye size={14} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        /* Cards View */
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredVessels.map((v) => (
            <div key={v.id} className="glass-card p-5 transition-all hover:border-sea-500/20">
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-sea-500/15 to-teal-500/15">
                    <Ship size={22} className="text-sea-400" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-navy-100">{v.name}</h4>
                    <p className="text-xs text-navy-400">IMO {v.imo} · {v.flag}</p>
                  </div>
                </div>
                <StatusBadge
                  status={v.status === 'At Sea' ? 'info' : v.status === 'In Port' ? 'success' : 'warning'}
                  label={v.status}
                />
              </div>
              <div className="space-y-2">
                {[
                  { icon: Anchor, label: 'Type', value: v.type },
                  { icon: Gauge, label: 'Speed', value: v.speed },
                  { icon: MapPin, label: 'Position', value: v.position },
                  { icon: Fuel, label: 'Fuel ROB', value: v.fuelROB },
                  { icon: Calendar, label: 'ETA', value: v.eta },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center justify-between rounded-lg bg-navy-800/30 px-3 py-2"
                  >
                    <span className="flex items-center gap-2 text-xs text-navy-400">
                      <item.icon size={12} />
                      {item.label}
                    </span>
                    <span className="text-xs font-semibold text-navy-200">{item.value}</span>
                  </div>
                ))}
              </div>
              <button className="btn-secondary mt-4 w-full justify-center">
                <Eye size={14} />
                View Details
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
