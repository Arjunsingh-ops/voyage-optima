import { lazy, Suspense } from 'react';

const Dashboard = lazy(() => import('../pages/Dashboard'));
const WeatherRouting = lazy(() => import('../pages/WeatherRouting'));
const RouteComparison = lazy(() => import('../pages/RouteComparison'));
const VoyageCost = lazy(() => import('../pages/VoyageCost'));
const LaycanRisk = lazy(() => import('../pages/LaycanRisk'));
const VesselManagement = lazy(() => import('../pages/VesselManagement'));
const Settings = lazy(() => import('../pages/Settings'));

export const routes = [
  { path: '/', element: Dashboard, label: 'Dashboard' },
  { path: '/weather-routing', element: WeatherRouting, label: 'Weather Routing' },
  { path: '/route-comparison', element: RouteComparison, label: 'Route Comparison' },
  { path: '/voyage-cost', element: VoyageCost, label: 'Voyage Cost' },
  { path: '/laycan-risk', element: LaycanRisk, label: 'Laycan Risk' },
  { path: '/vessel-management', element: VesselManagement, label: 'Vessel Management' },
  { path: '/settings', element: Settings, label: 'Settings' },
];
