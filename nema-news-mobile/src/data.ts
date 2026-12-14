export type AlertLevel = 'warning' | 'watch' | 'normal';

export interface MobileState {
  name: string;
  level: AlertLevel;
  forecast: string;
  waterLevel: string;
  humidity: string;
  rainfall: string;
}

export interface MobileHazard {
  id: string;
  title: string;
  state: string;
  level: AlertLevel;
  type: 'Flood' | 'Boat' | 'Rain' | 'Conflict';
  summary: string;
}

const STATE_NAMES = [
  'Abia', 'Adamawa', 'Akwa Ibom', 'Anambra', 'Bauchi', 'Bayelsa', 'Benue', 'Borno',
  'Cross River', 'Delta', 'Ebonyi', 'Edo', 'Ekiti', 'Enugu', 'FCT', 'Gombe', 'Imo',
  'Jigawa', 'Kaduna', 'Kano', 'Katsina', 'Kebbi', 'Kogi', 'Kwara', 'Lagos', 'Nasarawa',
  'Niger', 'Ogun', 'Ondo', 'Osun', 'Oyo', 'Plateau', 'Rivers', 'Sokoto', 'Taraba',
  'Yobe', 'Zamfara',
];

function levelFor(index: number): AlertLevel {
  if ([6, 7, 15, 24, 32].includes(index)) return 'warning';
  if ([0, 3, 10, 13, 18, 27, 29, 34].includes(index)) return 'watch';
  return 'normal';
}

export const demoStates: MobileState[] = STATE_NAMES.map((name, index) => {
  const level = levelFor(index);
  return {
    name,
    level,
    forecast: level === 'warning'
      ? 'Heavy rain expected. Avoid low-lying roads.'
      : level === 'watch'
        ? 'Rain likely later today. Check river levels.'
        : 'Mostly dry with some cloud.',
    waterLevel: level === 'warning' ? 'Above normal' : level === 'watch' ? 'Rising' : 'Normal',
    humidity: `${52 + ((index * 7) % 34)}%`,
    rainfall: `${8 + ((index * 11) % 62)} mm / 24h`,
  };
});

export const demoHazards: MobileHazard[] = [
  {
    id: 'm1',
    title: 'River bank flooding risk',
    state: 'Benue',
    level: 'warning',
    type: 'Flood',
    summary: 'Water level is above the local threshold in this demo scenario.',
  },
  {
    id: 'm2',
    title: 'Boat hazard on river route',
    state: 'Niger',
    level: 'watch',
    type: 'Boat',
    summary: 'Strong current and poor visibility in this demo scenario.',
  },
  {
    id: 'm3',
    title: 'Heavy rainfall expected',
    state: 'Lagos',
    level: 'warning',
    type: 'Rain',
    summary: 'Short bursts of heavy rain may affect drainage in this demo scenario.',
  },
  {
    id: 'm4',
    title: 'Security incident area',
    state: 'Borno',
    level: 'watch',
    type: 'Conflict',
    summary: 'Example area-of-interest report in this demo scenario.',
  },
];

export const demoNotifications = [
  'Benue flood risk is marked Warning.',
  'Boat hazard shown on the Niger river route.',
  'Lagos heavy-rain forecast is marked Warning.',
  'Conflict marker shown for Borno.',
];

export const demoFlows = [
  'NiMet: sends weather forecast; receives impact reports.',
  'NIHSA: sends river levels; receives flood reports.',
  'NASRDA: sends satellite indicators; receives area requests.',
  'NCC: sends delivery status; receives warning messages.',
  'NEMA: sends approved warnings; receives partner inputs.',
  'ECOWAS: sends regional outlook; receives national summaries.',
];

export const resources = [
  { name: 'NiMet', url: 'https://www.nimet.gov.ng/' },
  { name: 'NIHSA', url: 'https://nihsa.gov.ng/' },
  { name: 'NASRDA', url: 'https://nasrda.gov.ng/' },
  { name: 'NEMA', url: 'https://nema.gov.ng/' },
  { name: 'NCC', url: 'https://ncc.gov.ng/' },
  { name: 'ECOWAS', url: 'https://ecowas.int/' },
];
