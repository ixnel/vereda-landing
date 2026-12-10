import React, { Suspense, lazy } from 'react';
import ReactDOM from 'react-dom/client';
// MapLibre's CSS must load before index.css: it sets .maplibregl-map { position: relative },
// which would otherwise override the Tailwind `absolute inset-0` on every map container.
import 'maplibre-gl/dist/maplibre-gl.css';
import LegalPage from './components/LegalPage';
import './index.css';

// /privacy and /terms are standalone pages (the mobile app links to them).
// Everything else is the landing page, loaded lazily so the legal pages stay light.
const App = lazy(() => import('./App'));

const path = window.location.pathname.replace(/\/+$/, '').toLowerCase();
const legal = { '/privacy': 'privacy', '/privacy-policy': 'privacy', '/terms': 'terms', '/terms-of-service': 'terms' }[path];

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {legal ? (
      <LegalPage docKey={legal} />
    ) : (
      <Suspense fallback={<div className="min-h-screen bg-vereda-dark" />}>
        <App />
      </Suspense>
    )}
  </React.StrictMode>
);
