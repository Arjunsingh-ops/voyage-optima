import { Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import Dashboard from './pages/Dashboard';
import WeatherRouting from './pages/WeatherRouting';
import RouteComparison from './pages/RouteComparison';
import VoyageCost from './pages/VoyageCost';
import LaycanRisk from './pages/LaycanRisk';
import VesselManagement from './pages/VesselManagement';
import Settings from './pages/Settings';
import ErrorBoundary from './components/ErrorBoundary';

export default function App() {
  return (
    <ErrorBoundary>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/weather-routing" element={<WeatherRouting />} />
          <Route path="/route-comparison" element={<RouteComparison />} />
          <Route path="/voyage-cost" element={<VoyageCost />} />
          <Route path="/laycan-risk" element={<LaycanRisk />} />
          <Route path="/vessel-management" element={<VesselManagement />} />
          <Route path="/settings" element={<Settings />} />
        </Route>
      </Routes>
    </ErrorBoundary>
  );
}
