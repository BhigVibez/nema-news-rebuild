import type { AlertLevel, AgencyFlow, FeedSnapshot, HazardEvent, StateStatus } from '../types';

const STATE_NAMES = [
  'Abia',
  'Adamawa',
  'Akwa Ibom',
  'Anambra',
  'Bauchi',
  'Bayelsa',
  'Benue',
  'Borno',
  'Cross River',
  'Delta',
  'Ebonyi',
  'Edo',
  'Ekiti',
  'Enugu',
  'Federal Capital Territory',
  'Gombe',
  'Imo',
  'Jigawa',
  'Kaduna',
  'Kano',
  'Katsina',
  'Kebbi',
  'Kogi',
  'Kwara',
  'Lagos',
  'Nasarawa',
  'Niger',
  'Ogun',
  'Ondo',
  'Osun',
  'Oyo',
  'Plateau',
  'Rivers',
  'Sokoto',
  'Taraba',
  'Yobe',
  'Zamfara',
];

const DEMO_TIME = '2026-01-01T08:00:00Z';

function levelFor(index: number): AlertLevel {
  if ([6, 7, 15, 24, 32].includes(index)) return 'warning';
  if ([0, 3, 10, 13, 18, 27, 29, 34].includes(index)) return 'watch';
  return 'normal';
}

function forecastFor(level: AlertLevel, index: number): string {
  if (level === 'warning') return 'Heavy rain expected. Avoid low-lying roads and river banks.';
  if (level === 'watch') return 'Rain likely later today. Check river levels before travel.';
  return index % 3 === 0 ? 'Mostly dry with cloud cover.' : 'Light rain possible in the afternoon.';
}

export const demoStates: StateStatus[] = STATE_NAMES.map((name, index) => {
  const level = levelFor(index);
  return {
    id: `ref-${index + 1}`,
    name,
    level,
    forecast: forecastFor(level, index),
    waterLevel: level === 'warning' ? 'Above normal' : level === 'watch' ? 'Rising' : 'Normal',
    humidity: `${52 + ((index * 7) % 34)}%`,
    rainfall: `${8 + ((index * 11) % 62)} mm / 24h`,
    trigger: level === 'warning' ? 'River level and rainfall threshold crossed' : 'Routine monitoring',
    source: 'Awaiting live feed',
    updatedAt: DEMO_TIME,
    confidence: index % 5 === 0 ? 'Medium' : 'High',
    approval: index % 7 === 0 ? 'Pending review' : 'Approved',
  };
});

export const demoHazards: HazardEvent[] = [
  {
    id: 'ref-h-1',
    title: 'River bank flooding risk',
    state: 'Benue',
    level: 'warning',
    type: 'Flood',
    lat: 7.73,
    lng: 8.52,
    time: DEMO_TIME,
    source: 'Awaiting live feed',
    summary: 'Water level is above the local threshold .',
  },
  {
    id: 'ref-h-2',
    title: 'Boat hazard on river route',
    state: 'Niger',
    level: 'watch',
    type: 'Boat',
    lat: 9.1,
    lng: 6.45,
    time: DEMO_TIME,
    source: 'Awaiting live feed',
    summary: 'Strong current and poor visibility .',
  },
  {
    id: 'ref-h-3',
    title: 'Heavy rainfall expected',
    state: 'Lagos',
    level: 'warning',
    type: 'Rain',
    lat: 6.52,
    lng: 3.38,
    time: DEMO_TIME,
    source: 'Awaiting live feed',
    summary: 'Short bursts of heavy rain may affect drainage .',
  },
  {
    id: 'ref-h-4',
    title: 'Security incident area',
    state: 'Borno',
    level: 'watch',
    type: 'Conflict',
    lat: 11.83,
    lng: 13.16,
    time: DEMO_TIME,
    source: 'Awaiting live feed',
    summary: 'Example area-of-interest marker for conflict reporting .',
  },
  {
    id: 'ref-h-5',
    title: 'Market fire incident report',
    state: 'Kano',
    level: 'watch',
    type: 'Fire',
    lat: 12.0,
    lng: 8.52,
    time: DEMO_TIME,
    source: 'Awaiting live feed',
    summary: 'Fire incident marker for response coordination and public safety guidance.',
  },
  {
    id: 'ref-h-6',
    title: 'Major road traffic crash hotspot',
    state: 'Federal Capital Territory',
    level: 'warning',
    type: 'RoadCrash',
    lat: 9.06,
    lng: 7.49,
    time: DEMO_TIME,
    source: 'Awaiting live feed',
    summary: 'Road traffic crash marker to support emergency response and route advisory.',
  },
  {
    id: 'ref-h-7',
    title: 'Building collapse incident report',
    state: 'Rivers',
    level: 'warning',
    type: 'BuildingCollapse',
    lat: 4.8156,
    lng: 7.0498,
    time: DEMO_TIME,
    source: 'Awaiting live feed',
    summary: 'Building collapse marker for rescue coordination, public safety, and structural risk updates.',
  },
];

export const demoFlows: AgencyFlow[] = [
  {
    agency: 'NiMet',
    role: 'Weather and seasonal forecast',
    sends: 'Rainfall, temperature and wind forecasts',
    receives: 'State alert requests and impact reports',
    status: 'Ready to connect',
    lastSync: 'Not configured',
  },
  {
    agency: 'NIHSA',
    role: 'River and flood status',
    sends: 'Water level and flood threshold data',
    receives: 'Flood impact and boat incident reports',
    status: 'Ready to connect',
    lastSync: 'Not configured',
  },
  {
    agency: 'NASRDA',
    role: 'Satellite and geospatial data',
    sends: 'Satellite-derived hazard indicators',
    receives: 'Area-of-interest map requests',
    status: 'Ready to connect',
    lastSync: 'Not configured',
  },
  {
    agency: 'NCC',
    role: 'Communications and telecom alerts',
    sends: 'Network status and alert delivery status',
    receives: 'Warning messages for public broadcast',
    status: 'Ready to connect',
    lastSync: 'Not configured',
  },
  {
    agency: 'NEMA',
    role: 'National coordination',
    sends: 'Approved warnings and action guidance',
    receives: 'Harmonised inputs from all partners',
    status: 'Ready to connect',
    lastSync: 'Not configured',
  },
  {
    agency: 'ECOWAS',
    role: 'Regional early warning',
    sends: 'Regional hazard outlook',
    receives: 'National situation summaries',
    status: 'Ready to connect',
    lastSync: 'Not configured',
  },
];

export const demoNotifications = [
  'Benue river-bank flood risk is marked Warning.',
  'Boat hazard marker shown on the Niger river route.',
  'Lagos heavy-rain forecast is marked Warning.',
  'Conflict marker shown for an area of interest in Borno.',
];

export const demoFeed: FeedSnapshot = {
  live: false,
  generatedAt: DEMO_TIME,
  notice: 'Live feed not connected yet. Connect VITE_NEWS_FEED_URL for real-time updates.',
  states: demoStates,
  hazards: demoHazards,
  flows: demoFlows,
  notifications: demoNotifications,
};
