export const NAV_LINKS = [
  { label: 'Trails', href: '#trails' },
  { label: 'Navigation', href: '#navigation' },
  { label: 'Features', href: '#features' },
  { label: 'Community', href: '#community' },
  { label: 'About', href: '#about' },
];

// Map view centred on the Zamboanga City trail network.
export const ZAMBOANGA_CENTER = { lng: 122.102, lat: 7.005 };

export const TRAIL_CATEGORIES = ['All', 'Mountains', 'Waterfalls', 'Rivers'];
export const TRAIL_DIFFICULTIES = ['All', 'Easy', 'Moderate', 'Hard'];

export const EXPLORE_TRAILS = [
  {
    id: 'pasonanca-ridge',
    name: 'Pasonanca Watershed Ridge',
    location: 'Brgy. Pasonanca, Zamboanga City',
    category: 'Mountains',
    difficulty: 'Moderate',
    distanceKm: 8.4,
    elevationM: 612,
    estTime: '3h 15m',
    tempC: 24,
    condition: 'Partly Cloudy',
    hasExitLoop: true,
    lat: 6.982,
    lng: 122.072,
    route: [
      [6.968, 122.064],
      [6.973, 122.067],
      [6.978, 122.069],
      [6.982, 122.072],
      [6.987, 122.076],
    ],
  },
  {
    id: 'mt-pulumbato',
    name: 'Mt. Pulumbato Summit Trail',
    location: 'Brgy. Pasonanca, Zamboanga City',
    category: 'Mountains',
    difficulty: 'Hard',
    distanceKm: 12.6,
    elevationM: 845,
    estTime: '4h 40m',
    tempC: 22,
    condition: 'Clear',
    hasExitLoop: true,
    lat: 6.995,
    lng: 122.098,
    route: [
      [6.981, 122.088],
      [6.986, 122.091],
      [6.991, 122.095],
      [6.995, 122.098],
      [7.001, 122.103],
    ],
  },
  {
    id: 'merloquet-falls',
    name: 'Merloquet Falls Trail',
    location: 'Brgy. Sibulao, Zamboanga City',
    category: 'Waterfalls',
    difficulty: 'Easy',
    distanceKm: 4.2,
    elevationM: 215,
    estTime: '1h 30m',
    tempC: 26,
    condition: 'Partly Cloudy',
    hasExitLoop: false,
    lat: 7.055,
    lng: 122.145,
    route: [
      [7.046, 122.138],
      [7.050, 122.141],
      [7.053, 122.143],
      [7.055, 122.145],
    ],
  },
  {
    id: 'dulian-river',
    name: 'Dulian Falls & River Trek',
    location: 'Brgy. Dulian, Zamboanga City',
    category: 'Rivers',
    difficulty: 'Moderate',
    distanceKm: 6.8,
    elevationM: 380,
    estTime: '2h 35m',
    tempC: 25,
    condition: 'Light Breeze',
    hasExitLoop: true,
    lat: 7.018,
    lng: 122.122,
    route: [
      [7.007, 122.114],
      [7.011, 122.117],
      [7.015, 122.119],
      [7.018, 122.122],
      [7.022, 122.126],
    ],
  },
];

export const NAVIGATION_TABS = [
  {
    id: 'telemetry',
    label: 'Live Telemetry',
    heading: 'Expandable Live Metrics & Dual Activity Modes',
    description:
      'Record Hike and Trail Run sessions in the foreground or background with real-time Haversine distance, DEM elevation gain, current elevation, velocity, and user-weight MET calories.',
    bullets: [
      'Collapsed and full-screen MetricsPanel with live pause and resume banner',
      'Switch between Hike and Trail Run activity profiles anytime before starting',
      'Automatic post-activity DEM elevation refinement for smooth climb stats',
    ],
  },
  {
    id: 'safety',
    label: 'Safety & Map Controls',
    heading: 'Built-In Safeguards for Remote Mountain Trails',
    description:
      'Switch between Standard, Satellite, and Hybrid maps in 2D or 3D terrain pitch, load switchable exit loops, and stay protected with automated trail safety controls.',
    bullets: [
      'Trailhead proximity check warns if you start far from the verified route',
      '50-meter off-route visual banner with spoken Text-to-Speech (TTS) alerts',
      'Keep Screen Awake and idle Auto-Pause to protect moving time accuracy',
    ],
  },
  {
    id: 'playback',
    label: '3D Playback & Share',
    heading: 'Replay Your Trek in 3D & Export 9:16 Stories',
    description:
      'Cinematically swoop into 3D satellite route playback with timeline scrubbing and 1x/2x speeds, then generate transparent GPX overlays and metrics cards for Facebook and Instagram Stories.',
    bullets: [
      'Animated 3D satellite replay with interactive timeline scrubber (1x / 2x)',
      'Cloud-archived activity logs with Everyone, Followers, or Only Me visibility',
      '9:16 visual story cards for routes, metrics grids, trail photos, and 40 badges',
    ],
  },
];

export const COMMUNITY_HIKES = [
  {
    id: 'hike-1',
    title: 'Pasonanca Watershed Sunrise Dayhike',
    hostName: 'Ianel Toribio',
    activityType: 'Hike',
    location: 'Brgy. Pasonanca, Zamboanga City',
    assemblyPoint: 'Pasonanca Park Entrance',
    jumpOffPoint: 'Upper Pasonanca Trailhead',
    difficulty: 'Moderate',
    distanceKm: 8.4,
    elevationGainM: 612,
    estimatedTime: '3.5 hrs',
    date: 'Sat, Dec 12',
    assemblyTime: '04:30 AM',
    fees: '₱200 (Guide & Environmental Fee)',
    maxParticipants: 10,
    currentParticipants: 7,
    status: 'Open',
    isHostedByMe: false,
  },
  {
    id: 'hike-2',
    title: 'Mt. Pulumbato Conditioning Trail Run',
    hostName: 'Lowel Guevara Jr.',
    activityType: 'Trail Run',
    location: 'Brgy. Pasonanca, Zamboanga City',
    assemblyPoint: 'Abong-Abong Marker',
    jumpOffPoint: 'Pulumbato Ridge Gate',
    difficulty: 'Hard',
    distanceKm: 12.6,
    elevationGainM: 845,
    estimatedTime: '4.5 hrs',
    date: 'Sun, Dec 13',
    assemblyTime: '05:00 AM',
    fees: '₱250 (Local Guide & Registration)',
    maxParticipants: 8,
    currentParticipants: 5,
    status: 'Open',
    isHostedByMe: true,
  },
  {
    id: 'hike-3',
    title: 'Merloquet Falls Beginner Community Trek',
    hostName: 'Mark Anthony Jimenez',
    activityType: 'Hike',
    location: 'Brgy. Sibulao, Zamboanga City',
    assemblyPoint: 'Vitali Highway Junction',
    jumpOffPoint: 'Brgy. Sibulao Hall',
    difficulty: 'Easy',
    distanceKm: 4.2,
    elevationGainM: 215,
    estimatedTime: '1.5 hrs',
    date: 'Sat, Dec 19',
    assemblyTime: '06:00 AM',
    fees: '₱350 (Van Pool + Entrance)',
    maxParticipants: 12,
    currentParticipants: 9,
    status: 'Open',
    isHostedByMe: false,
  },
];

export const ABOUT_DATA = {
  eyebrow: 'About Us',
  heading: 'Built for safer, connected hiking in Zamboanga City.',
  description:
    'VEREDA (A Mobile-Based Hiking Trail Navigation and Community Hike Coordination System) was created to replace fragmented screenshots, verbal directions, and scattered group posts with one unified Android platform for local hikers, trail runners, and organizers.',
  institution:
    'College of Information and Computing Science — Zamboanga Peninsula Polytechnic State University',
  date: 'December 2026',
  adviser: 'Ferdinand V. Andrade, MIT',
  team: [
    'Ianel E. Toribio',
    'Lowel S. Guevara Jr.',
    'Mark Anthony Jimenez',
    'Jann Darel Siangco',
  ],
};

export const LEGAL_DOCS = {
  privacy: {
    title: 'Privacy Policy',
    updated: 'Effective December 2026',
    intro:
      'VEREDA is committed to protecting your personal data in accordance with Republic Act No. 10173 (Data Privacy Act of 2012). This policy explains what information we collect, how it is protected, and the controls you have over your account.',
    sections: [
      {
        heading: '1. Information We Collect',
        body: 'Following data minimization principles, we collect only the details needed for navigation, activity tracking, and community coordination: your authentication credentials (email/password or Google Sign-In via Firebase Authentication), optional profile metrics (name, photo, birthdate, gender, height, and weight for MET calorie estimation), GPS activity logs, uploaded trail photos, and community hike listings.',
      },
      {
        heading: '2. Privacy-Preserving Contact Matching (SHA-256)',
        body: 'When you use friend discovery in the Connect module, device phone numbers are normalized locally and converted using one-way SHA-256 cryptographic hashing before querying Cloud Firestore. Plain-text phone numbers from your contacts are never transmitted or stored openly.',
      },
      {
        heading: '3. Visibility Controls & Data Security',
        body: 'All communication with Firebase, Mapbox, OpenWeatherMap, and Cloud AI services uses HTTPS/TLS encryption. You control who can see each archived activity (Everyone, Followers, or Only Me), enforced through Cloud Firestore security rules.',
      },
      {
        heading: '4. Mochi AI & Offline Local Storage',
        body: 'Conversations with the Mochi AI Trail Assistant are session-based and are not permanently archived to cloud storage once the chat screen is closed. Downloaded offline Mapbox tiles, app preferences, and active session buffers are stored locally on your device and can be cleared anytime in Settings.',
      },
      {
        heading: '5. Your Account Controls',
        body: 'You may update your profile details, change default activity visibility, adjust analytics sharing, reset your password, or permanently delete your account directly from App Settings.',
      },
    ],
  },
  terms: {
    title: 'Terms of Service',
    updated: 'Effective December 2026',
    intro:
      'By installing or using the VEREDA Android mobile application, you agree to the following terms governing trail navigation, safety features, and community hike coordination.',
    sections: [
      {
        heading: '1. Platform & Geographic Scope',
        body: 'VEREDA is designed for Android smartphones (Android 8.0 / API Level 26 or higher). The administrator-verified GPX trail catalog and community event location picker are focused on outdoor hiking destinations across Zamboanga City.',
      },
      {
        heading: '2. Advisory Safety Disclaimer',
        body: 'Trailhead proximity warnings, idle auto-pausing, 50-meter off-route visual banners, and spoken Text-to-Speech (TTS) notifications are strictly personal advisory reminders. VEREDA does not provide satellite SOS messaging and does not automatically contact or dispatch emergency rescue services. You remain solely responsible for your preparation, judgment, and physical safety on the trail.',
      },
      {
        heading: '3. GPS Accuracy & Connectivity',
        body: 'GPS tracking accuracy depends on device hardware, satellite visibility, forest canopy, and weather conditions. While per-trail offline Mapbox tiles and local GPS logging work without signal, an active internet connection is required for live weather updates, Mochi AI responses, community hike hosting and join requests, notifications, and cloud backups.',
      },
      {
        heading: '4. Community Activities & Itemized Fees',
        body: 'Organizers may list schedules, assembly and jump-off pins, transportation notes, weather policies, and itemized fees in Philippine Pesos (₱) for informational and coordination purposes only. VEREDA does not process online payments and does not provide in-app peer-to-peer or group messaging.',
      },
      {
        heading: '5. Responsible Use',
        body: 'Only administrator-verified routes are published for guided navigation. Users agree to provide truthful information when hosting or joining community activities and to follow local trail guidelines and responsible outdoor practices.',
      },
    ],
  },
};