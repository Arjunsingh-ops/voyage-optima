import { useState, useEffect, useCallback } from 'react';

/**
 * Simulates loading data with a delay (for demo purposes).
 */
export function useSimulatedLoading(duration = 800) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), duration);
    return () => clearTimeout(timer);
  }, [duration]);

  return loading;
}

/**
 * Manages toggling of map layers.
 */
export function useMapLayers() {
  const [layers, setLayers] = useState({
    wind: true,
    wave: true,
    current: false,
    eca: true,
    weather: true,
    mainRoute: true,
    altRoute: false,
  });

  const toggleLayer = useCallback((layer) => {
    setLayers((prev) => ({ ...prev, [layer]: !prev[layer] }));
  }, []);

  return { layers, toggleLayer };
}

/**
 * Persisted state using localStorage.
 */
export function usePersistedState(key, defaultValue) {
  const [state, setState] = useState(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved ? JSON.parse(saved) : defaultValue;
    } catch {
      return defaultValue;
    }
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(state));
  }, [key, state]);

  return [state, setState];
}
