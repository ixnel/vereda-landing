// Small replicas of widgets from the Flutter app (dark theme), used by the
// landing page mockups so they look like the real screens.
import React from 'react';
import { APP } from '../../utils/appTheme';

export function formatElapsed(totalSeconds) {
  const s = Math.max(0, Math.floor(totalSeconds));
  const h = Math.floor(s / 3600);
  const mm = String(Math.floor((s % 3600) / 60)).padStart(2, '0');
  const ss = String(s % 60).padStart(2, '0');
  return h > 0 ? `${h}:${mm}:${ss}` : `${mm}:${ss}`;
}

export function distanceValue(km, unitSystem) {
  return (unitSystem === 'imperial' ? km * 0.621371 : km).toFixed(2);
}

export function elevationValue(m, unitSystem) {
  return Math.round(unitSystem === 'imperial' ? m * 3.28084 : m).toLocaleString();
}

export const distUnit = (u) => (u === 'imperial' ? 'mi' : 'km');
export const elevUnit = (u) => (u === 'imperial' ? 'ft' : 'm');

/** Material-style icons drawn inline (the app uses Material Icons). */
export const MI = {
  chevronDown: 'M7.41 8.59 12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z',
  chevronLeft: 'M15.41 7.41 14 6l-6 6 6 6 1.41-1.41L10.83 12z',
  layers:
    'm11.99 18.54-7.37-5.73L3 14.07l9 7 9-7-1.63-1.27-7.38 5.74zM12 16l7.36-5.73L21 9l-9-7-9 7 1.63 1.27L12 16z',
  myLocation:
    'M12 8c-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4-1.79-4-4-4zm8.94 3A8.994 8.994 0 0 0 13 3.06V1h-2v2.06A8.994 8.994 0 0 0 3.06 11H1v2h2.06A8.994 8.994 0 0 0 11 20.94V23h2v-2.06A8.994 8.994 0 0 0 20.94 13H23v-2h-2.06zM12 19c-3.87 0-7-3.13-7-7s3.13-7 7-7 7 3.13 7 7-3.13 7-7 7z',
  warning: 'M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z',
  pause: 'M6 19h4V5H6v14zm8-14v14h4V5h-4z',
  play: 'M8 5v14l11-7z',
  stop: 'M6 6h12v12H6z',
  openFull: 'M21 11V3h-8l3.29 3.29-10 10L3 13v8h8l-3.29-3.29 10-10z',
  navigation: 'M12 2 4.5 20.29l.71.71L12 18l6.79 3 .71-.71z',
  route:
    'M19 15.18V7c0-2.21-1.79-4-4-4s-4 1.79-4 4v10c0 1.1-.9 2-2 2s-2-.9-2-2V8.82C8.16 8.4 9 7.3 9 6c0-1.66-1.34-3-3-3S3 4.34 3 6c0 1.3.84 2.4 2 2.82V17c0 2.21 1.79 4 4 4s4-1.79 4-4V7c0-1.1.9-2 2-2s2 .9 2 2v8.18A2.996 2.996 0 0 0 18 21c1.66 0 3-1.34 3-3 0-1.3-.84-2.4-2-2.82z',
  bookmark: 'M17 3H7c-1.1 0-2 .9-2 2v16l7-3 7 3V5c0-1.1-.9-2-2-2zm0 15-5-2.18L7 18V5h10v13z',
  download: 'M18 15v3H6v-3H4v3c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2v-3h-2zm-1-4-1.41-1.41L13 12.17V4h-2v8.17L8.41 9.59 7 11l5 5 5-5z',
  sun: 'M12 7c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5zM2 13h2c.55 0 1-.45 1-1s-.45-1-1-1H2c-.55 0-1 .45-1 1s.45 1 1 1zm18 0h2c.55 0 1-.45 1-1s-.45-1-1-1h-2c-.55 0-1 .45-1 1s.45 1 1 1zM11 2v2c0 .55.45 1 1 1s1-.45 1-1V2c0-.55-.45-1-1-1s-1 .45-1 1zm0 18v2c0 .55.45 1 1 1s1-.45 1-1v-2c0-.55-.45-1-1-1s-1 .45-1 1zM5.99 4.58a.996.996 0 0 0-1.41 0 .996.996 0 0 0 0 1.41l1.06 1.06c.39.39 1.03.39 1.41 0s.39-1.03 0-1.41L5.99 4.58zm12.37 12.37a.996.996 0 0 0-1.41 0 .996.996 0 0 0 0 1.41l1.06 1.06c.39.39 1.03.39 1.41 0a.996.996 0 0 0 0-1.41l-1.06-1.06zm1.06-10.96a.996.996 0 0 0 0-1.41.996.996 0 0 0-1.41 0l-1.06 1.06c-.39.39-.39 1.03 0 1.41s1.03.39 1.41 0l1.06-1.06zM7.05 18.36a.996.996 0 0 0 0-1.41.996.996 0 0 0-1.41 0l-1.06 1.06c-.39.39-.39 1.03 0 1.41s1.03.39 1.41 0l1.06-1.06z',
  cloud:
    'M19.35 10.04A7.49 7.49 0 0 0 12 4C9.11 4 6.6 5.64 5.35 8.04A5.994 5.994 0 0 0 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96zM19 18H6c-2.21 0-4-1.79-4-4 0-2.05 1.53-3.76 3.56-3.97l1.07-.11.5-.95A5.469 5.469 0 0 1 12 6c2.62 0 4.88 1.86 5.39 4.43l.3 1.5 1.53.11A2.98 2.98 0 0 1 22 15c0 1.65-1.35 3-3 3z',
  sms: 'M20 2H4c-1.1 0-1.99.9-1.99 2L2 22l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zM9 11H7V9h2v2zm4 0h-2V9h2v2zm4 0h-2V9h2v2z',
  share:
    'M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92s2.92-1.31 2.92-2.92-1.31-2.92-2.92-2.92z',
  mic: 'M12 14c1.66 0 2.99-1.34 2.99-3L15 5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3zm5.3-3c0 3-2.54 5.1-5.3 5.1S6.7 14 6.7 11H5c0 3.41 2.72 6.23 6 6.72V21h2v-3.28c3.28-.48 6-3.3 6-6.72h-1.7z',
  send: 'M2.01 21 23 12 2.01 3 2 10l15 2-15 2z',
};

export function Icon({ d, size = 22, color = 'currentColor', className = '' }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill={color} className={className} aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

export function MapCircleButton({ children, bg = APP.panel, size = 44, className = '' }) {
  return (
    <span
      className={`flex shrink-0 items-center justify-center rounded-full text-white ${className}`}
      style={{ width: size, height: size, background: bg }}
    >
      {children}
    </span>
  );
}

/** "GPS Acquired" badge with signal bars, as shown at the top of Navigate. */
export function GpsBadge({ scale = 1 }) {
  return (
    <span
      className="inline-flex items-center rounded-full"
      style={{ background: APP.panel, padding: `${8 * scale}px ${16 * scale}px`, gap: 8 * scale }}
    >
      <span className="flex items-end" style={{ height: 18 * scale, gap: 2 * scale }}>
        {[6, 10, 14, 18].map((h) => (
          <span key={h} style={{ width: 3.5 * scale, height: h * scale, background: APP.gpsOk, borderRadius: 1 }} />
        ))}
      </span>
      <span style={{ color: APP.gpsOk, fontSize: 14 * scale, fontWeight: 600 }}>GPS Acquired</span>
    </span>
  );
}

/** Collapsed live-navigation MetricsPanel (route name + Time / Distance / Elevation gain). */
export function MetricsPanel({ routeName, seconds, km, gainM, unitSystem = 'metric', paused = false, scale = 1 }) {
  const metric = (value, unit, label) => (
    <div className="flex-1 min-w-0" style={{ padding: `0 ${3 * scale}px` }}>
      <p className="whitespace-nowrap tabular-nums" style={{ lineHeight: 1.1 }}>
        <span style={{ fontSize: 28 * scale, fontWeight: 700, color: '#fff' }}>{value}</span>
        {unit && <span style={{ fontSize: 28 * 0.42 * scale, fontWeight: 600, color: '#E0E0E0' }}> {unit}</span>}
      </p>
      <p style={{ fontSize: 13 * scale, fontWeight: 500, color: '#E0E0E0', marginTop: 4 * scale }}>{label}</p>
    </div>
  );
  return (
    <div className="relative overflow-hidden" style={{ background: APP.panel, borderRadius: 24 * scale }}>
      {paused && (
        <div
          className="flex items-center justify-center font-bold text-black"
          style={{ background: APP.paused, height: 32 * scale, fontSize: 13 * scale }}
        >
          Paused
        </div>
      )}
      <div style={{ padding: `${14 * scale}px ${20 * scale}px` }}>
        <p
          className="truncate text-center font-bold text-white"
          style={{ fontSize: 18 * scale, padding: `0 ${36 * scale}px` }}
        >
          {routeName}
        </p>
        <div className="flex" style={{ marginTop: 22 * scale }}>
          {metric(formatElapsed(seconds), null, 'Time')}
          {metric(distanceValue(km, unitSystem), distUnit(unitSystem), 'Distance')}
          {metric(elevationValue(gainM, unitSystem), elevUnit(unitSystem), 'Elevation gain')}
        </div>
      </div>
      <span className="absolute" style={{ top: 4 * scale, right: 4 * scale, padding: 12 * scale, color: '#BDBDBD' }}>
        <Icon d={MI.openFull} size={22 * scale} />
      </span>
    </div>
  );
}

/** Trail card weather pill (icon + temperature on #2C2C2E). */
export function WeatherPill({ temp, condition = 'Clear', scale = 1 }) {
  const cloudy = /cloud/i.test(condition);
  return (
    <span
      className="inline-flex items-center rounded-full font-bold text-white"
      style={{ background: APP.pill, padding: `${8 * scale}px ${14 * scale}px`, gap: 6 * scale, fontSize: 14 * scale }}
    >
      <Icon d={cloudy ? MI.cloud : MI.sun} size={18 * scale} color="#fff" />
      {temp}
    </span>
  );
}
