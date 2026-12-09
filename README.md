# Vereda landing page

Marketing site for the Vereda Android app, built with Vite, React, Tailwind CSS,
Framer Motion, and MapLibre GL.

## Run it

```bash
cd landing
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in landing/dist
```

## Sections

| Section | What it shows |
| --- | --- |
| Hero | Cinematic 3D map: starts on the globe, flies into Zamboanga City, draws the trails, then slowly orbits while a hiker dot walks the route. |
| Trail explorer (`#trails`) | Interactive map with trail-type and difficulty filters, Standard / Satellite / Hybrid styles, a 2D / 3D terrain toggle, and an elevation profile per trail. |
| Navigation (`#navigation`) | Live telemetry, off-route safety alerts, and 3D playback, each with an animated phone demo. |
| Features (`#features`) | Offline maps, Mochi AI, SOS, elevation profiles, badges and stories. |
| Community (`#community`) | How group hikes work and sample listings with join requests. |
| About, CTA, footer | Team and institution, download call to action, Privacy Policy and Terms modals. |

Content lives in `src/data/veredaData.js`.

## Maps (no API key needed)

| Layer | Source |
| --- | --- |
| Standard | CARTO Dark Matter raster tiles (OpenStreetMap data) |
| Satellite | Esri World Imagery |
| Hybrid | Esri World Imagery + CARTO dark labels |
| 3D terrain and hillshade | AWS Terrain Tiles (Terrarium encoding) |

Attribution is shown in each map's corner. The preview routes in
`veredaData.js` are illustrative; the app uses admin-verified GPX routes.
Animations respect the visitor's "reduce motion" setting.
