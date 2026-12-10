import React, { createContext, useContext, useEffect, useState } from 'react';
import { loadTrails, addWeather } from './firebaseTrails';

const TrailsContext = createContext({ trails: [], status: 'loading' });

export function TrailsProvider({ children }) {
  const [state, setState] = useState({ trails: [], status: 'loading' });

  useEffect(() => {
    let alive = true;
    loadTrails()
      .then(async ({ trails, source }) => {
        if (!alive) return;
        setState({ trails, status: trails.length ? 'ready' : 'empty', source });
        const withWeather = await addWeather(trails);
        if (alive) setState((s) => ({ ...s, trails: withWeather }));
      })
      .catch(() => alive && setState({ trails: [], status: 'error' }));
    return () => {
      alive = false;
    };
  }, []);

  return <TrailsContext.Provider value={state}>{children}</TrailsContext.Provider>;
}

export const useTrails = () => useContext(TrailsContext);
