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

// Trails come from the app's Firestore `trails` collection (see firebaseTrails.js).

export const NAVIGATION_TABS = [
  {
    id: 'telemetry',
    label: 'Navigate',
    heading: 'Live metrics on a 3D trail map',
    description:
      'Pick a verified route and tap Start. Your track is drawn in blue over the green guide route while time, distance, and elevation gain update live.',
    bullets: [
      'Expand the metrics card to see calories, pace, elevation, ETA, and distance remaining',
      'The trail elevation profile shows exactly where the climbs are',
      'Save the recording as a Hike or Trail Run when you finish',
    ],
  },
  {
    id: 'safety',
    label: 'Safety',
    heading: 'Warnings before you get lost',
    description:
      'If you stray more than 50 m from the route, Vereda warns you on screen and, if you turn on Voice Alerts, out loud too.',
    bullets: [
      '"Whoa there, explorer!" warns you when you start far from the trailhead',
      'Keep Screen Awake and Auto-Pause in Recording settings',
      'The SOS button sends your exact coordinates by SMS or share sheet',
    ],
  },
  {
    id: 'playback',
    label: '3D Playback',
    heading: 'Replay your hike in 3D',
    description:
      'Watch your saved route play back over 3D satellite terrain, scrub the timeline, and switch between 1x and 2x speed.',
    bullets: [
      'Time, distance, and elevation gain follow the replay',
      'Share your activity or badges as 9:16 story images',
      'Choose who sees each activity: Everyone, Followers, or Only Me',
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