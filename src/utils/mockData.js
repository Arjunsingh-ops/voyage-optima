// Mock data for the Maritime Platform
export const dashboardMetrics = {
  totalDistance: { value: '8,245', unit: 'NM', trend: 'neutral', trendValue: '' },
  eta: { value: 'Jun 28', unit: '14:30 UTC', trend: 'up', trendValue: '+2h' },
  weatherRisk: { value: '32', unit: '%', trend: 'down', trendValue: '-5%' },
  fuelConsumption: { value: '1,842', unit: 'MT', trend: 'down', trendValue: '-3.2%' },
  voyageCost: { value: '$485K', unit: 'USD', trend: 'up', trendValue: '+1.8%' },
  laycanStatus: { value: 'On Time', unit: '', trend: 'up', trendValue: '98%' },
};

export const fuelTrendData = [
  { day: 'Day 1', consumption: 42, optimized: 38 },
  { day: 'Day 2', consumption: 45, optimized: 40 },
  { day: 'Day 3', consumption: 48, optimized: 41 },
  { day: 'Day 4', consumption: 44, optimized: 39 },
  { day: 'Day 5', consumption: 51, optimized: 43 },
  { day: 'Day 6', consumption: 47, optimized: 42 },
  { day: 'Day 7', consumption: 43, optimized: 38 },
  { day: 'Day 8', consumption: 46, optimized: 40 },
  { day: 'Day 9', consumption: 50, optimized: 44 },
  { day: 'Day 10', consumption: 44, optimized: 39 },
  { day: 'Day 11', consumption: 42, optimized: 37 },
  { day: 'Day 12', consumption: 48, optimized: 42 },
];

export const costBreakdownData = [
  { name: 'Fuel (VLSFO)', value: 285000, color: '#0ea5e9' },
  { name: 'Fuel (LSMGO)', value: 62000, color: '#14b8a6' },
  { name: 'Port Charges', value: 45000, color: '#f59e0b' },
  { name: 'Canal Fees', value: 38000, color: '#8b5cf6' },
  { name: 'Insurance', value: 32000, color: '#ef4444' },
  { name: 'Crew Cost', value: 23000, color: '#ec4899' },
];

export const speedConsumptionData = [
  { speed: 10, consumption: 22 },
  { speed: 11, consumption: 28 },
  { speed: 12, consumption: 35 },
  { speed: 13, consumption: 42 },
  { speed: 14, consumption: 52 },
  { speed: 15, consumption: 64 },
  { speed: 16, consumption: 78 },
  { speed: 17, consumption: 95 },
];

export const weatherAlerts = [
  { id: 1, type: 'Gale Warning', severity: 'danger', region: 'Bay of Biscay', wind: '45-55 kts', waves: '6-8m', impact: '+8h ETA' },
  { id: 2, type: 'Monsoon Activity', severity: 'warning', region: 'Arabian Sea', wind: '30-40 kts', waves: '4-6m', impact: '+4h ETA' },
  { id: 3, type: 'High Waves', severity: 'warning', region: 'Indian Ocean', wind: '25-35 kts', waves: '3-5m', impact: '+2h ETA' },
];

export const routeWaypoints = [
  { id: 1, lat: 51.9, lng: 4.5, name: 'Rotterdam', type: 'departure' },
  { id: 2, lat: 48.4, lng: -5.1, name: 'Ushant TSS', type: 'waypoint' },
  { id: 3, lat: 36.1, lng: -5.4, name: 'Gibraltar Strait', type: 'waypoint' },
  { id: 4, lat: 31.3, lng: 32.3, name: 'Suez Canal Entry', type: 'waypoint' },
  { id: 5, lat: 12.6, lng: 43.1, name: 'Bab el-Mandeb', type: 'waypoint' },
  { id: 6, lat: 6.0, lng: 60.0, name: 'Arabian Sea WP', type: 'waypoint' },
  { id: 7, lat: 1.3, lng: 103.8, name: 'Singapore', type: 'arrival' },
];

export const alternateWaypoints = [
  { id: 1, lat: 51.9, lng: 4.5, name: 'Rotterdam', type: 'departure' },
  { id: 2, lat: 48.4, lng: -5.1, name: 'Ushant TSS', type: 'waypoint' },
  { id: 3, lat: 36.1, lng: -5.4, name: 'Gibraltar Strait', type: 'waypoint' },
  { id: 4, lat: 31.3, lng: 32.3, name: 'Suez Canal', type: 'waypoint' },
  { id: 5, lat: 12.6, lng: 43.1, name: 'Bab el-Mandeb', type: 'waypoint' },
  { id: 6, lat: 2.0, lng: 65.0, name: 'Alt Route WP1', type: 'waypoint' },
  { id: 7, lat: -2.0, lng: 80.0, name: 'Alt Route WP2', type: 'waypoint' },
  { id: 8, lat: 1.3, lng: 103.8, name: 'Singapore', type: 'arrival' },
];

export const weatherZones = [
  { id: 1, lat: 47.0, lng: -6.0, radius: 200000, type: 'gale', label: 'Gale Zone', color: '#ef4444' },
  { id: 2, lat: 8.0, lng: 55.0, radius: 350000, type: 'monsoon', label: 'SW Monsoon', color: '#f59e0b' },
  { id: 3, lat: -5.0, lng: 75.0, radius: 250000, type: 'waves', label: 'High Waves', color: '#f97316' },
];

export const ecaZones = [
  { id: 1, name: 'North Sea ECA', bounds: [[48.0, -5.0], [62.0, 10.0]], color: '#8b5cf6' },
  { id: 2, name: 'Mediterranean SECA', bounds: [[30.0, -6.0], [46.0, 36.0]], color: '#8b5cf680' },
];

export const voyageMetrics = {
  totalDistance: '8,245 NM',
  voyageDays: '18.5 days',
  avgSpeed: '13.2 kts',
  fuelConsumption: '1,842 MT',
  totalFuelCost: '$347,000',
  ecaCost: '$62,000',
  nonEcaCost: '$285,000',
  co2Cost: '$28,400',
  co2Emissions: '5,680 MT',
};

export const detourInfo = {
  additionalDistance: '+245 NM',
  additionalDays: '+1.2 days',
  fuelImpact: '+98 MT',
  costImpact: '+$18,500',
};

export const routeComparisonData = {
  routeA: {
    name: 'Great Circle Route',
    distance: '8,245 NM',
    eta: 'Jun 28, 14:30',
    fuel: '1,842 MT',
    cost: '$485,000',
    weatherRisk: 32,
    laycanCompliance: 98,
    co2: '5,680 MT',
  },
  routeB: {
    name: 'Weather Optimized Route',
    distance: '8,490 NM',
    eta: 'Jun 29, 22:00',
    fuel: '1,740 MT',
    cost: '$467,000',
    weatherRisk: 12,
    laycanCompliance: 95,
    co2: '5,365 MT',
  },
};

export const comparisonFuelTrend = [
  { day: 'D1', routeA: 42, routeB: 38 },
  { day: 'D2', routeA: 45, routeB: 39 },
  { day: 'D3', routeA: 51, routeB: 40 },
  { day: 'D4', routeA: 48, routeB: 41 },
  { day: 'D5', routeA: 44, routeB: 39 },
  { day: 'D6', routeA: 47, routeB: 42 },
  { day: 'D7', routeA: 50, routeB: 43 },
  { day: 'D8', routeA: 46, routeB: 40 },
  { day: 'D9', routeA: 43, routeB: 38 },
  { day: 'D10', routeA: 48, routeB: 42 },
];

export const comparisonCostBreakdown = [
  { category: 'Fuel VLSFO', routeA: 285000, routeB: 260000 },
  { category: 'Fuel LSMGO', routeA: 62000, routeB: 58000 },
  { category: 'Port Charges', routeA: 45000, routeB: 45000 },
  { category: 'Canal Fees', routeA: 38000, routeB: 38000 },
  { category: 'Insurance', routeA: 32000, routeB: 42000 },
  { category: 'Other', routeA: 23000, routeB: 24000 },
];

export const laycanData = {
  laycanWindow: { start: 'Jun 25, 2026', end: 'Jun 30, 2026' },
  currentETA: 'Jun 28, 2026 · 14:30 UTC',
  delayRisk: 15,
  bufferDays: 1.6,
  recommendation: 'Maintain current speed. ETA is well within the laycan window with 1.6 days buffer.',
  scenarios: [
    { name: 'Current Plan', eta: 'Jun 28 14:30', risk: 15, speed: '13.2 kts', fuel: '1,842 MT', status: 'safe' },
    { name: 'Slow Steam', eta: 'Jun 30 08:00', risk: 45, speed: '11.0 kts', fuel: '1,520 MT', status: 'warning' },
    { name: 'Weather Delay', eta: 'Jul 01 06:00', risk: 85, speed: '13.2 kts', fuel: '1,920 MT', status: 'danger' },
    { name: 'Fast Transit', eta: 'Jun 26 20:00', risk: 5, speed: '15.5 kts', fuel: '2,280 MT', status: 'safe' },
  ],
  timeline: [
    { date: 'Jun 20', event: 'Departure Rotterdam', type: 'milestone' },
    { date: 'Jun 22', event: 'Gibraltar Transit', type: 'waypoint' },
    { date: 'Jun 24', event: 'Suez Canal Entry', type: 'milestone' },
    { date: 'Jun 25', event: 'Laycan Window Opens', type: 'laycan' },
    { date: 'Jun 28', event: 'Current ETA Singapore', type: 'eta' },
    { date: 'Jun 30', event: 'Laycan Window Closes', type: 'laycan' },
  ],
};

export const vessels = [
  { id: 1, name: 'MV Pacific Voyager', imo: '9876543', type: 'Bulk Carrier', dwt: '82,000', flag: '🇱🇷', status: 'At Sea', speed: '13.2 kts', position: 'Arabian Sea', eta: 'Jun 28', fuelROB: '1,240 MT' },
  { id: 2, name: 'MV Atlantic Spirit', imo: '9876544', type: 'Container Ship', dwt: '65,000', flag: '🇵🇦', status: 'In Port', speed: '0.0 kts', position: 'Rotterdam', eta: '-', fuelROB: '2,100 MT' },
  { id: 3, name: 'MV Nordic Star', imo: '9876545', type: 'Tanker', dwt: '105,000', flag: '🇲🇭', status: 'At Sea', speed: '12.8 kts', position: 'Mediterranean', eta: 'Jul 02', fuelROB: '1,800 MT' },
  { id: 4, name: 'MV Eastern Wind', imo: '9876546', type: 'Bulk Carrier', dwt: '76,000', flag: '🇸🇬', status: 'At Anchor', speed: '0.0 kts', position: 'Singapore Strait', eta: 'Jun 22', fuelROB: '890 MT' },
  { id: 5, name: 'MV Southern Cross', imo: '9876547', type: 'Container Ship', dwt: '92,000', flag: '🇬🇷', status: 'At Sea', speed: '14.1 kts', position: 'South China Sea', eta: 'Jun 25', fuelROB: '1,560 MT' },
];

export const voyageCostData = {
  totalCost: '$485,000',
  fuelCost: '$347,000',
  portCost: '$45,000',
  canalCost: '$38,000',
  insuranceCost: '$32,000',
  crewCost: '$23,000',
  costPerNM: '$58.82',
  costPerDay: '$26,216',
  dailyCosts: [
    { day: 'D1', fuel: 24500, port: 0, other: 1300 },
    { day: 'D2', fuel: 26200, port: 0, other: 1300 },
    { day: 'D3', fuel: 28100, port: 0, other: 1300 },
    { day: 'D4', fuel: 25800, port: 0, other: 1300 },
    { day: 'D5', fuel: 29500, port: 5000, other: 1300 },
    { day: 'D6', fuel: 27200, port: 12000, other: 1300 },
    { day: 'D7', fuel: 26800, port: 8000, other: 1300 },
    { day: 'D8', fuel: 25000, port: 0, other: 1300 },
    { day: 'D9', fuel: 27400, port: 0, other: 1300 },
    { day: 'D10', fuel: 28900, port: 0, other: 1300 },
    { day: 'D11', fuel: 26100, port: 0, other: 1300 },
    { day: 'D12', fuel: 24800, port: 0, other: 1300 },
  ],
  fuelPrices: [
    { date: 'Jan', vlsfo: 580, lsmgo: 820 },
    { date: 'Feb', vlsfo: 595, lsmgo: 835 },
    { date: 'Mar', vlsfo: 610, lsmgo: 850 },
    { date: 'Apr', vlsfo: 588, lsmgo: 840 },
    { date: 'May', vlsfo: 602, lsmgo: 855 },
    { date: 'Jun', vlsfo: 615, lsmgo: 865 },
  ],
};

export const recentVoyages = [
  { id: 1, route: 'Rotterdam → Singapore', vessel: 'MV Pacific Voyager', distance: '8,245 NM', cost: '$485K', status: 'active' },
  { id: 2, route: 'Houston → Yokohama', vessel: 'MV Atlantic Spirit', distance: '9,120 NM', cost: '$542K', status: 'completed' },
  { id: 3, route: 'Santos → Qingdao', vessel: 'MV Nordic Star', distance: '10,840 NM', cost: '$624K', status: 'completed' },
  { id: 4, route: 'Tubarao → Rotterdam', vessel: 'MV Eastern Wind', distance: '5,680 NM', cost: '$328K', status: 'planning' },
];
