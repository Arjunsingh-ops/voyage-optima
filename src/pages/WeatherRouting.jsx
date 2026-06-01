import { useState, useMemo } from 'react';
import {
  MapContainer,
  TileLayer,
  Polyline,
  CircleMarker,
  Circle,
  Rectangle,
  Popup,
  Tooltip as MapTooltip,
} from 'react-leaflet';
import {
  Anchor,
  MapPin,
  Wind,
  Waves,
  Droplets,
  Shield,
  AlertTriangle,
  Navigation,
  Calendar,
  Gauge,
  Ship,
  Fuel,
  ChevronDown,
  ChevronUp,
  Eye,
  EyeOff,
  Route as RouteIcon,
  DollarSign,
  Clock,
  CloudRain,
  Zap,
  ArrowRight,
  Info,
} from 'lucide-react';
import StatusBadge from '../components/StatusBadge';
import { useSimulatedLoading, useMapLayers } from '../hooks/useMapData';
import { SkeletonChart } from '../components/Skeletons';
import {
  routeWaypoints,
  alternateWaypoints,
  weatherZones,
  ecaZones,
  voyageMetrics,
  weatherAlerts,
  detourInfo,
} from '../utils/mockData';

function LayerToggle({ layers, toggleLayer }) {
  const [open, setOpen] = useState(true);
  const layerDefs = [
    { key: 'mainRoute', label: 'Main Route', icon: RouteIcon, color: '#0ea5e9' },
    { key: 'altRoute', label: 'Alternate Route', icon: RouteIcon, color: '#f59e0b' },
    { key: 'wind', label: 'Wind Layer', icon: Wind, color: '#38bdf8' },
    { key: 'wave', label: 'Wave Layer', icon: Waves, color: '#14b8a6' },
    { key: 'current', label: 'Ocean Currents', icon: Droplets, color: '#8b5cf6' },
    { key: 'weather', label: 'Weather Zones', icon: CloudRain, color: '#f87171' },
    { key: 'eca', label: 'ECA Zones', icon: Shield, color: '#a78bfa' },
  ];

  return (
    <div className="glass-card p-4">
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between text-sm font-semibold text-navy-100"
      >
        <span className="flex items-center gap-2">
          <Eye size={14} className="text-sea-400" />
          Map Layers
        </span>
        {open ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
      </button>
      {open && (
        <div className="mt-3 space-y-1.5">
          {layerDefs.map((l) => (
            <button
              key={l.key}
              onClick={() => toggleLayer(l.key)}
              className={`flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-medium transition-all ${
                layers[l.key]
                  ? 'bg-navy-700/30 text-navy-100'
                  : 'text-navy-500 hover:text-navy-400'
              }`}
            >
              <span
                className="h-2.5 w-2.5 rounded-sm"
                style={{
                  background: layers[l.key] ? l.color : '#1e3a5f40',
                }}
              />
              {l.label}
              {layers[l.key] ? (
                <Eye size={12} className="ml-auto text-navy-400" />
              ) : (
                <EyeOff size={12} className="ml-auto text-navy-600" />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default function WeatherRouting() {
  const loading = useSimulatedLoading(500);
  const { layers, toggleLayer } = useMapLayers();
  const [showDetour, setShowDetour] = useState(false);

  const mainRoutePositions = useMemo(
    () => routeWaypoints.map((wp) => [wp.lat, wp.lng]),
    []
  );
  const altRoutePositions = useMemo(
    () => alternateWaypoints.map((wp) => [wp.lat, wp.lng]),
    []
  );

  if (loading) return <SkeletonChart className="h-[calc(100vh-7rem)]" />;

  return (
    <div className="flex h-[calc(100vh-7rem)] gap-4 animate-fade-in">
      {/* ── Left Panel ──────────────────────────────── */}
      <div className="flex w-[300px] shrink-0 flex-col gap-4 overflow-y-auto pr-1">
        {/* Route Parameters */}
        <div className="glass-card p-4">
          <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-navy-100">
            <Navigation size={14} className="text-sea-400" />
            Route Parameters
          </h3>
          <div className="space-y-3">
            <div>
              <label className="mb-1 block text-xs font-medium text-navy-400">Departure Port</label>
              <input className="input-field" defaultValue="Rotterdam, NL" />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-navy-400">Destination Port</label>
              <input className="input-field" defaultValue="Singapore, SG" />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="mb-1 block text-xs font-medium text-navy-400">Departure Date</label>
                <input type="date" className="input-field" defaultValue="2026-06-10" />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-navy-400">Vessel Speed</label>
                <input className="input-field" defaultValue="13.2 kts" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="mb-1 block text-xs font-medium text-navy-400">Draft (m)</label>
                <input className="input-field" defaultValue="12.5" />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-navy-400">Bunker ROB</label>
                <input className="input-field" defaultValue="2,100 MT" />
              </div>
            </div>
            <button className="btn-primary w-full justify-center">
              <Zap size={14} />
              Optimize Route
            </button>
          </div>
        </div>

        {/* Map Layers */}
        <LayerToggle layers={layers} toggleLayer={toggleLayer} />

        {/* Weather Alerts */}
        <div className="glass-card p-4">
          <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-navy-100">
            <AlertTriangle size={14} className="text-amber-400" />
            Weather Alerts
          </h3>
          <div className="space-y-2.5">
            {weatherAlerts.map((alert) => (
              <div
                key={alert.id}
                className="rounded-lg border border-navy-700/20 bg-navy-800/30 p-3"
              >
                <div className="mb-1.5 flex items-center justify-between">
                  <span className="text-xs font-semibold text-navy-100">{alert.type}</span>
                  <StatusBadge status={alert.severity} label={alert.severity} />
                </div>
                <p className="mb-1 text-[11px] text-navy-400">{alert.region}</p>
                <div className="flex gap-3 text-[11px] text-navy-400">
                  <span>Wind: {alert.wind}</span>
                  <span>Waves: {alert.waves}</span>
                </div>
                <div className="mt-2 flex items-center gap-1 text-xs font-semibold text-amber-400">
                  <Clock size={11} />
                  ETA Impact: {alert.impact}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Suggested Detour */}
        <div className="glass-card p-4">
          <button
            onClick={() => setShowDetour(!showDetour)}
            className="flex w-full items-center justify-between text-sm font-semibold text-navy-100"
          >
            <span className="flex items-center gap-2">
              <Info size={14} className="text-teal-400" />
              Suggested Detour
            </span>
            {showDetour ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
          </button>
          {showDetour && (
            <div className="mt-3 space-y-2">
              {[
                { label: 'Additional Distance', value: detourInfo.additionalDistance, icon: RouteIcon },
                { label: 'Additional Days', value: detourInfo.additionalDays, icon: Clock },
                { label: 'Fuel Impact', value: detourInfo.fuelImpact, icon: Fuel },
                { label: 'Cost Impact', value: detourInfo.costImpact, icon: DollarSign },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex items-center justify-between rounded-lg bg-navy-800/30 px-3 py-2.5"
                >
                  <span className="flex items-center gap-2 text-xs text-navy-400">
                    <item.icon size={12} />
                    {item.label}
                  </span>
                  <span className="font-mono text-xs font-semibold text-amber-400">
                    {item.value}
                  </span>
                </div>
              ))}
              <button className="btn-secondary w-full justify-center mt-2">
                Apply Detour
              </button>
            </div>
          )}
        </div>
      </div>

      {/* ── Map ─────────────────────────────────────── */}
      <div className="relative flex-1 overflow-hidden rounded-xl border border-navy-700/30">
        <MapContainer
          center={[25, 50]}
          zoom={3}
          className="h-full w-full"
          zoomControl={true}
          scrollWheelZoom={true}
        >
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution='&copy; OpenStreetMap'
          />

          {/* ECA Zones */}
          {layers.eca &&
            ecaZones.map((zone) => (
              <Rectangle
                key={zone.id}
                bounds={zone.bounds}
                pathOptions={{
                  color: zone.color,
                  fillColor: zone.color,
                  fillOpacity: 0.08,
                  weight: 1,
                  dashArray: '6 4',
                }}
              >
                <MapTooltip>{zone.name}</MapTooltip>
              </Rectangle>
            ))}

          {/* Weather Zones */}
          {layers.weather &&
            weatherZones.map((zone) => (
              <Circle
                key={zone.id}
                center={[zone.lat, zone.lng]}
                radius={zone.radius}
                pathOptions={{
                  color: zone.color,
                  fillColor: zone.color,
                  fillOpacity: 0.1,
                  weight: 1.5,
                  dashArray: '4 3',
                }}
              >
                <MapTooltip>{zone.label}</MapTooltip>
              </Circle>
            ))}

          {/* Alternate Route */}
          {layers.altRoute && (
            <Polyline
              positions={altRoutePositions}
              pathOptions={{
                color: '#f59e0b',
                weight: 2.5,
                opacity: 0.6,
                dashArray: '8 6',
              }}
            />
          )}

          {/* Main Route */}
          {layers.mainRoute && (
            <>
              <Polyline
                positions={mainRoutePositions}
                pathOptions={{
                  color: '#0ea5e9',
                  weight: 3,
                  opacity: 0.9,
                }}
              />
              {/* Animated glow */}
              <Polyline
                positions={mainRoutePositions}
                pathOptions={{
                  color: '#38bdf8',
                  weight: 8,
                  opacity: 0.15,
                }}
              />
            </>
          )}

          {/* Waypoints */}
          {routeWaypoints.map((wp) => {
            const isTerminal = wp.type === 'departure' || wp.type === 'arrival';
            return (
              <CircleMarker
                key={wp.id}
                center={[wp.lat, wp.lng]}
                radius={isTerminal ? 7 : 4}
                pathOptions={{
                  color: isTerminal ? '#0ea5e9' : '#38bdf8',
                  fillColor: isTerminal ? '#0ea5e9' : '#0f2038',
                  fillOpacity: 1,
                  weight: isTerminal ? 3 : 2,
                }}
              >
                <Popup>
                  <div className="text-center">
                    <p className="font-semibold">{wp.name}</p>
                    <p className="text-xs opacity-75 capitalize">{wp.type}</p>
                    <p className="text-xs mt-1">{wp.lat.toFixed(2)}°N, {wp.lng.toFixed(2)}°E</p>
                  </div>
                </Popup>
                <MapTooltip>{wp.name}</MapTooltip>
              </CircleMarker>
            );
          })}
        </MapContainer>

        {/* Map Legend Overlay */}
        <div className="absolute bottom-4 left-4 z-[1000] rounded-xl border border-navy-700/30 bg-navy-900/90 px-4 py-3 backdrop-blur-lg">
          <div className="flex items-center gap-5 text-[11px] font-medium">
            <span className="flex items-center gap-1.5">
              <span className="h-0.5 w-5 rounded bg-sea-500" />
              <span className="text-navy-300">Main Route</span>
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-0.5 w-5 rounded bg-amber-500" style={{ borderTop: '2px dashed #f59e0b', height: 0 }} />
              <span className="text-navy-300">Alt Route</span>
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full border-2 border-sea-500 bg-sea-500" />
              <span className="text-navy-300">Port</span>
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full border border-rose-500/40 bg-rose-500/10" />
              <span className="text-navy-300">Weather</span>
            </span>
          </div>
        </div>
      </div>

      {/* ── Right Panel ─────────────────────────────── */}
      <div className="flex w-[280px] shrink-0 flex-col gap-4 overflow-y-auto pl-1">
        {/* Voyage Metrics */}
        <div className="glass-card p-4">
          <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-navy-100">
            <Gauge size={14} className="text-sea-400" />
            Voyage Metrics
          </h3>
          <div className="space-y-2">
            {[
              { label: 'Total Distance', value: voyageMetrics.totalDistance },
              { label: 'Voyage Days', value: voyageMetrics.voyageDays },
              { label: 'Avg Speed', value: voyageMetrics.avgSpeed },
              { label: 'Fuel Consumption', value: voyageMetrics.fuelConsumption },
              { label: 'Total Fuel Cost', value: voyageMetrics.totalFuelCost },
              { label: 'ECA Cost', value: voyageMetrics.ecaCost },
              { label: 'Non-ECA Cost', value: voyageMetrics.nonEcaCost },
              { label: 'CO₂ Cost', value: voyageMetrics.co2Cost },
              { label: 'CO₂ Emissions', value: voyageMetrics.co2Emissions },
            ].map((item) => (
              <div
                key={item.label}
                className="flex items-center justify-between rounded-lg bg-navy-800/30 px-3 py-2.5"
              >
                <span className="text-xs text-navy-400">{item.label}</span>
                <span className="font-mono text-xs font-semibold text-navy-100">
                  {item.value}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Vessel Info */}
        <div className="glass-card p-4">
          <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-navy-100">
            <Ship size={14} className="text-teal-400" />
            Vessel Details
          </h3>
          <div className="space-y-2 text-xs">
            {[
              { label: 'Vessel', value: 'MV Pacific Voyager' },
              { label: 'IMO', value: '9876543' },
              { label: 'Type', value: 'Bulk Carrier' },
              { label: 'DWT', value: '82,000 MT' },
              { label: 'Flag', value: '🇱🇷 Liberia' },
              { label: 'Draft', value: '12.5 m' },
            ].map((item) => (
              <div
                key={item.label}
                className="flex items-center justify-between rounded-lg bg-navy-800/30 px-3 py-2.5"
              >
                <span className="text-navy-400">{item.label}</span>
                <span className="font-semibold text-navy-200">{item.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Speed Recommendation */}
        <div className="glass-card border-teal-500/20 p-4">
          <div className="mb-2 flex items-center gap-2">
            <Zap size={14} className="text-teal-400" />
            <h3 className="text-sm font-semibold text-navy-100">Recommendation</h3>
          </div>
          <p className="text-xs leading-relaxed text-navy-300">
            Reduce speed to <span className="font-semibold text-teal-400">12.5 kts</span> through
            the Bay of Biscay to avoid gale conditions. Resume{' '}
            <span className="font-semibold text-teal-400">13.2 kts</span> after Gibraltar.
            Estimated fuel savings: <span className="font-semibold text-emerald-400">42 MT</span>.
          </p>
        </div>
      </div>
    </div>
  );
}
