import type { AlertLevel, HazardEvent } from '../types';

export type HazardTypeKey = Extract<
  HazardEvent['type'],
  'Flood' | 'Conflict' | 'Fire' | 'RoadCrash' | 'Boat' | 'Rain' | 'BuildingCollapse'
>;

export interface HazardProfile {
  key: HazardTypeKey;
  slug: string;
  label: string;
  icon: string;
  image: string;
  imageAlt: string;
  // Source details are kept for licence records only; they are not shown in the UI.
  imageSource: string;
  imageSourceUrl: string;
  description: string;
  forecast: string;
  impact: string;
  action: string;
  steps: string[];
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
    imageAlt: 'Houses submerged by floodwater in Makurdi, Nigeria',
    imageSource: 'Wikimedia Commons (Achakpa)',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Water_Submerged_settlement.jpg',
    description: 'River overflow, flash floods and coastal flooding.',
    forecast: 'River levels may rise further where rainfall continues. Low-lying roads, markets and riverbank communities are most exposed.',
    impact: 'Possible displacement, road closures, damaged homes and farms, and polluted water sources. Expect disruption to travel and school attendance.',
    action: 'Move to higher ground, avoid flooded roads, and follow local evacuation guidance.',
    steps: [
      'Move to higher ground before water reaches your home; take documents, medicine and a charged phone.',
      'Do not walk or drive through flooded roads or bridges; turn back and take another route.',
      'Keep away from drains and electrical poles, and treat water as unsafe until authorities say it is safe.',
    ],
    partners: ['NIHSA', 'NiMet', 'NEMA', 'State SEMA'],
    trigger: 'River level or rainfall threshold crossed',
  },
  {
    key: 'Conflict',
    slug: 'social-conflict',
    label: 'Social conflict',
    icon: '⚠️',
    image: '/hazards/social-conflict.jpg',
    imageAlt: 'Destroyed buildings after insurgent attack at Bama Police Station, Borno State, Nigeria',
    imageSource: 'Wikimedia Commons (Ifeatu Nnaobi)',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Destroyed_Buildings_at_the_Bama_Police_Station_Borno_State_Nigeria.jpg',
    description: 'Security incidents and displacement risk by area of interest.',
    forecast: 'Tension may affect access to roads, markets and safe routes. New displacement may be reported if incidents continue.',
    impact: 'Restricted movement, loss of access to services, protection risks for vulnerable people, and pressure on host communities.',
    action: 'Avoid affected areas, follow official safety guidance, and use designated safe routes.',
    steps: [
      'Avoid the affected area and do not gather to watch; use the routes advised by local authorities.',
      'Keep identity documents and family contact details ready, and agree a safe meeting point.',
      'Follow security and humanitarian teams, and do not return home until it is declared safe.',
    ],
    partners: ['NEMA', 'Security agencies', 'Humanitarian partners'],
    trigger: 'Area-of-interest incident report',
  },
  {
    key: 'Fire',
    slug: 'fire',
    label: 'Fire',
    icon: '🔥',
    image: '/hazards/fire.jpg',
    imageAlt: 'Fire outbreak burning equipment in Nigeria',
    imageSource: 'Wikimedia Commons (Fachab)',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Conveyor_on_fire_outbreak.jpg',
    description: 'Market, bush and structural fire incidents.',
    forecast: 'Dry conditions and dense settlements can allow fire to spread quickly. Smoke may affect nearby communities.',
    impact: 'Loss of life or property, smoke inhalation, displacement, and disruption to markets and local commerce.',
    action: 'Keep exit routes clear, report fire early, and move away from smoke and flames.',
    steps: [
      'Raise the alarm and call the fire service immediately; give the exact location.',
      'Leave by the nearest safe exit and help children, older people or neighbours if you can do so safely.',
      'Stay upwind and away from smoke; do not re-enter until the fire service clears the building.',
    ],
    partners: ['Fire Service', 'NEMA', 'Health agencies'],
    trigger: 'Fire incident report',
  },
  {
    key: 'RoadCrash',
    slug: 'road-traffic-crashes',
    label: 'Road traffic crashes',
    icon: '🚗',
    image: '/hazards/road-traffic-crashes.jpg',
    imageAlt: 'Burning vehicle wrecks after a road accident in southern Nigeria',
    imageSource: 'Wikimedia Commons (Aart Rietveld)',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:ASC_Leiden_-_Rietveld_Collection_-_Nigeria_1970_-_1973_-_01_-_096_Accident_on_a_road_in_South_Nigeria._Burning_car_wrecks_of_a_van_and_a_tank_truck_seen_through_the_windshield_-_Southern_Nigeria.jpg',
    description: 'Major crashes and emergency response hotspots.',
    forecast: 'High-risk corridors may see secondary crashes if warning signs and traffic control are not put in place quickly.',
    impact: 'Casualties, blocked routes, delayed emergency response, and disruption to goods and commuter movement.',
    action: 'Use safe routes, obey traffic control, and give emergency responders clear access.',
    steps: [
      'Slow down, keep a safe distance and follow police or FRSC control at the scene.',
      'Move to a safe place, switch on hazard lights and place a warning triangle if it is safe.',
      'Call emergency services with the location; do not move injured people unless there is immediate danger.',
    ],
    partners: ['FRSC', 'NEMA', 'Health agencies'],
    trigger: 'Crash hotspot or major incident report',
  },
  {
    key: 'Boat',
    slug: 'boat-mishaps',
    label: 'Boat mishaps',
    icon: '🚤',
    image: '/hazards/boat-mishaps.png',
    imageAlt: 'Shipwreck remains on Lighthouse Beach, Lagos, Nigeria',
    imageSource: 'Wikimedia Commons (Jeremy Weate)',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:2009_LighthouseBeach_shipdeck_Lagos_Nigeria_4203765490.png',
    description: 'Capsizing risks, unsafe crossings and boat accidents.',
    forecast: 'Strong currents, poor visibility and overloaded vessels increase the risk of further incidents on river routes.',
    impact: 'Drowning or missing persons, disrupted river transport, and delayed delivery of goods and passengers.',
    action: 'Avoid unsafe crossings, use registered boats, and wear life jackets.',
    steps: [
      'Do not board overloaded boats or cross in strong current, heavy rain or poor visibility.',
      'Wear a life jacket and check the boat has enough fuel and a working way to call for help.',
      'If the boat capsizes, stay with it if safe, signal for help and assist others only if you can.',
    ],
    partners: ['NIHSA', 'NIMASA', 'NEMA'],
    trigger: 'Boat incident or unsafe water-condition report',
  },
  {
    key: 'Rain',
    slug: 'severe-weather',
    label: 'Severe weather',
    icon: '🌧️',
    image: '/hazards/severe-weather.jpg',
    imageAlt: 'Flooded road in Lagos, Nigeria after heavy rain',
    imageSource: 'Wikimedia Commons (Bibiire1)',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Flooded_road_in_Lagos.jpg',
    description: 'Heavy rain, windstorms and thunderstorms.',
    forecast: 'Short bursts of heavy rain and wind gusts may affect drainage, roofs and road visibility.',
    impact: 'Fallen trees, roof damage, drainage blockage, power disruption and unsafe travel conditions.',
    action: 'Secure loose property, avoid exposed roads, and stay alert to weather updates.',
    steps: [
      'Secure roofing sheets, loose objects and drainage around your home before heavy rain.',
      'Avoid exposed roads, fallen trees and power lines during windstorms.',
      'Keep a charged phone or battery radio for weather updates and warnings.',
    ],
    partners: ['NiMet', 'NASRDA', 'NEMA'],
    trigger: 'Rainfall or wind threshold alert',
  },
  {
    key: 'BuildingCollapse',
    slug: 'building-collapse',
    label: 'Building collapse',
    icon: '???',
    image: '/hazards/building-collapse.jpg',
    imageAlt: 'Collapsed building after the 2020 Aegean Sea earthquake',
    imageSource: 'Wikimedia Commons (Oğulcan Bakiler, VOA)',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:2020_Aegean_Sea_earthquake_collapsed_building.jpg',
    description: 'Structural failure of buildings under construction or in use.',
    forecast: 'Heavy rain, poor construction, or weak structures can increase collapse risk. Nearby buildings and roads may be affected during rescue operations.',
    impact: 'Deaths or injuries, trapped people, blocked roads, damaged nearby property, and displacement of residents.',
    action: 'Stay away from the collapsed area, report trapped persons to emergency services, and do not enter damaged buildings until cleared.',
    steps: [
      'Stay well away from the collapsed structure and any damaged nearby buildings; do not enter.',
      'Call NEMA, the fire service and police with the exact location, and report anyone trapped.',
      'Keep onlookers back and do not use heavy machinery unless rescue teams direct it.',
    ],
    partners: ['NEMA', 'State SEMA', 'Fire Service', 'Police', 'Health agencies'],
    trigger: 'Building collapse incident report',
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

export function findProfileForHazardType(type: HazardEvent['type']): HazardProfile | undefined {
  if (type === 'Wind') return HAZARD_PROFILES.find((profile) => profile.key === 'Rain');
  return HAZARD_PROFILES.find((profile) => profile.key === type);
}
