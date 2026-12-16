import type { AlertLevel, HazardEvent } from '../types';

export type HazardTypeKey = Extract<
  HazardEvent['type'],
  'Flood' | 'Conflict' | 'Fire' | 'RoadCrash' | 'Boat' | 'Rain'
>;

export interface HazardProfile {
  key: HazardTypeKey;
  slug: string;
  label: string;
  icon: string;
  image: string;
  imageAlt: string;
  imageSource: string;
  imageSourceUrl: string;
  description: string;
  forecast: string;
  impact: string;
  action: string;
  partners: string[];
  trigger: string;
}

export const HAZARD_PROFILES: HazardProfile[] = [
  {
    key: 'Flood',
    slug: 'flooding',
    label: 'Flooding',
    icon: '🌊',
    image: '/hazards/flooding.jpg',
    imageAlt: 'NEMA officials assessing flood impact in Kaduna State, Nigeria',
    imageSource: 'NEMA Nigeria',
    imageSourceUrl: 'https://nema.gov.ng/nema-responds-to-flood-incident-in-kaduna-state',
    description: 'River overflow, flash floods and coastal flooding.',
    forecast: 'River levels may rise further where rainfall continues. Low-lying roads, markets and riverbank communities are most exposed.',
    impact: 'Possible displacement, road closures, damaged homes and farms, and polluted water sources. Expect disruption to travel and school attendance.',
    action: 'Move to higher ground, avoid flooded roads, and follow local evacuation guidance.',
    partners: ['NIHSA', 'NiMet', 'NEMA', 'State SEMA'],
    trigger: 'River level or rainfall threshold crossed',
  },
  {
    key: 'Conflict',
    slug: 'social-conflict',
    label: 'Social conflict',
    icon: '⚠️',
    image: '/hazards/social-conflict.jpg',
    imageAlt: 'NEMA officials supporting displaced people in Plateau State, Nigeria',
    imageSource: 'NEMA Nigeria',
    imageSourceUrl: 'https://nema.gov.ng/overview-of-nema-response-in-plateau-state/',
    description: 'Security incidents and displacement risk by area of interest.',
    forecast: 'Tension may affect access to roads, markets and safe routes. New displacement may be reported if incidents continue.',
    impact: 'Restricted movement, loss of access to services, protection risks for vulnerable people, and pressure on host communities.',
    action: 'Avoid affected areas, follow official safety guidance, and use designated safe routes.',
    partners: ['NEMA', 'Security agencies', 'Humanitarian partners'],
    trigger: 'Area-of-interest incident report',
  },
  {
    key: 'Fire',
    slug: 'fire',
    label: 'Fire',
    icon: '🔥',
    image: '/hazards/fire.jpg',
    imageAlt: 'NEMA and partners responding to fire outbreak at Singa Market in Kano, Nigeria',
    imageSource: 'NEMA Nigeria',
    imageSourceUrl: 'https://nema.gov.ng/nema-coordinates-multi-agency-response-to-fire-outbreak-at-singa-market-kano',
    description: 'Market, bush and structural fire incidents.',
    forecast: 'Dry conditions and dense settlements can allow fire to spread quickly. Smoke may affect nearby communities.',
    impact: 'Loss of life or property, smoke inhalation, displacement, and disruption to markets and local commerce.',
    action: 'Keep exit routes clear, report fire early, and move away from smoke and flames.',
    partners: ['Fire Service', 'NEMA', 'Health agencies'],
    trigger: 'Fire incident report',
  },
  {
    key: 'RoadCrash',
    slug: 'road-traffic-crashes',
    label: 'Road traffic crashes',
    icon: '🚗',
    image: '/hazards/road-traffic-crashes.jpg',
    imageAlt: 'Emergency responders at a tanker accident scene on East-West Road, Rivers State, Nigeria',
    imageSource: 'NEMA Nigeria',
    imageSourceUrl: 'https://nema.gov.ng/tanker-accident-along-east%E2%80%91west-road-nkpolu-junction-obio-akpor-lga-rivers-state',
    description: 'Major crashes and emergency response hotspots.',
    forecast: 'High-risk corridors may see secondary crashes if warning signs and traffic control are not put in place quickly.',
    impact: 'Casualties, blocked routes, delayed emergency response, and disruption to goods and commuter movement.',
    action: 'Use safe routes, obey traffic control, and give emergency responders clear access.',
    partners: ['FRSC', 'NEMA', 'Health agencies'],
    trigger: 'Crash hotspot or major incident report',
  },
  {
    key: 'Boat',
    slug: 'boat-mishaps',
    label: 'Boat mishaps',
    icon: '🚤',
    image: '/hazards/boat-mishaps.jpg',
    imageAlt: 'NEMA and responders during search and rescue after a boat mishap in Sokoto, Nigeria',
    imageSource: 'NEMA Nigeria',
    imageSourceUrl: 'https://nema.gov.ng/update-on-sokoto-boat-mishap',
    description: 'Capsizing risks, unsafe crossings and boat accidents.',
    forecast: 'Strong currents, poor visibility and overloaded vessels increase the risk of further incidents on river routes.',
    impact: 'Drowning or missing persons, disrupted river transport, and delayed delivery of goods and passengers.',
    action: 'Avoid unsafe crossings, use registered boats, and wear life jackets.',
    partners: ['NIHSA', 'NIMASA', 'NEMA'],
    trigger: 'Boat incident or unsafe water-condition report',
  },
  {
    key: 'Rain',
    slug: 'severe-weather',
    label: 'Severe weather',
    icon: '🌧️',
    image: '/hazards/severe-weather.jpg',
    imageAlt: 'NEMA assessment of windstorm impact in Ebonyi State, Nigeria',
    imageSource: 'NEMA Nigeria',
    imageSourceUrl: 'https://nema.gov.ng/nema-assesses-windstorm-disaster-impact-across-communities-in-ebonyi-state',
    description: 'Heavy rain, windstorms and thunderstorms.',
    forecast: 'Short bursts of heavy rain and wind gusts may affect drainage, roofs and road visibility.',
    impact: 'Fallen trees, roof damage, drainage blockage, power disruption and unsafe travel conditions.',
    action: 'Secure loose property, avoid exposed roads, and stay alert to weather updates.',
    partners: ['NiMet', 'NASRDA', 'NEMA'],
    trigger: 'Rainfall or wind threshold alert',
  },
];

const LEVEL_RANK: Record<AlertLevel, number> = { normal: 1, watch: 2, warning: 3 };

export function rankForLevel(level: AlertLevel): number {
  return LEVEL_RANK[level];
}

export function levelFromRank(rank: number): AlertLevel {
  if (rank >= 3) return 'warning';
  if (rank === 2) return 'watch';
  return 'normal';
}

export function findProfileBySlug(slug?: string): HazardProfile | undefined {
  return HAZARD_PROFILES.find((profile) => profile.slug === slug);
}
