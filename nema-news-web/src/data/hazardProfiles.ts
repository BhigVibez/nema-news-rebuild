import type { AlertLevel, HazardEvent } from '../types';

export type HazardTypeKey = Extract<
  HazardEvent['type'],
  'Flood' | 'Conflict' | 'Fire' | 'RoadCrash' | 'Boat' | 'Rain' | 'BuildingCollapse' | 'Landslide' | 'Erosion'
>;

export interface ImpactEstimate {
  peopleAtRisk: number;
  deaths: number;
  injured: number;
  displaced: number;
  properties: number;
  farmlandHa: number;
  economicLossM: number;
}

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
  // Illustrative planning figures for a warning-level event, scaled by alert level.
  impactEstimate: ImpactEstimate;
  // What emergency response officers should do when this hazard occurs.
  officerSteps: string[];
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
    impactEstimate: { peopleAtRisk: 120000, deaths: 16, injured: 210, displaced: 28000, properties: 4200, farmlandHa: 8600, economicLossM: 3200 },
    officerSteps: [
      'Verify the alert with NIHSA river readings and the State SEMA before deploying teams.',
      'Pre-position boats, life jackets, ropes and medical kits; agree evacuation routes and assembly points.',
      'Coordinate evacuation of low-lying communities with SEMA, police, fire service and health teams.',
      'Track displaced people, water levels and access roads; send verified updates to the NCC desk for broadcast.',
      'After the water recedes, inspect damaged homes and clear routes only when they are declared safe.',
    ],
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
    impactEstimate: { peopleAtRisk: 65000, deaths: 14, injured: 45, displaced: 22000, properties: 850, farmlandHa: 300, economicLossM: 1400 },
    officerSteps: [
      'Get security clearance and coordinate with police or NSCDC before entering the affected area.',
      'Agree safe access corridors and a staging point with security and humanitarian partners.',
      'Support evacuation and first aid for people at risk, prioritising children, older people and people with disabilities.',
      'Stay neutral and protect vulnerable groups; never enter without an escort.',
      'Debrief with all partners and hand over to IDP and protection teams.',
    ],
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
    impactEstimate: { peopleAtRisk: 12000, deaths: 5, injured: 32, displaced: 1800, properties: 480, farmlandHa: 10, economicLossM: 750 },
    officerSteps: [
      'Confirm the location and the fire-service response; keep the access road clear for fire tenders.',
      'Establish a cordon and evacuate nearby buildings, checking for trapped people.',
      'Coordinate with the fire service, FRSC, police and ambulance teams.',
      'Support shelter and first aid for displaced residents.',
      'Log the incident, casualties and property damage after the fire is out.',
    ],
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
    impactEstimate: { peopleAtRisk: 4000, deaths: 8, injured: 48, displaced: 0, properties: 26, farmlandHa: 0, economicLossM: 260 },
    officerSteps: [
      'Secure the scene and coordinate with FRSC, police and ambulance services.',
      'Set up traffic control to prevent secondary crashes.',
      'Support triage and casualty transport to the nearest hospitals.',
      'Clear the route only after the police release the scene.',
      'Report the crash location, injuries and response times.',
    ],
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
    impactEstimate: { peopleAtRisk: 800, deaths: 6, injured: 9, displaced: 0, properties: 2, farmlandHa: 0, economicLossM: 90 },
    officerSteps: [
      'Confirm the last known boat position with local boat operators and NIMASA or NIHSA.',
      'Deploy rescue boats with life jackets, ropes and diving support if available.',
      'Set up a family information point and record missing persons.',
      'Share search updates with the NCC desk for broadcast to river communities.',
      'Review the crossing after the rescue and report unsafe operators.',
    ],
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
    impactEstimate: { peopleAtRisk: 55000, deaths: 4, injured: 80, displaced: 5200, properties: 1600, farmlandHa: 1100, economicLossM: 640 },
    officerSteps: [
      'Monitor NiMet warnings and pre-position teams before the storm arrives.',
      'Clear drains and secure loose roofing on public buildings where it is safe.',
      'Respond to fallen trees, power lines and roof collapses with the fire service and utility teams.',
      'Advise the public through NCC channels and close roads where lines are down.',
      'Survey the damage and report to NEMA headquarters after the storm.',
    ],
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
    impactEstimate: { peopleAtRisk: 450, deaths: 7, injured: 22, displaced: 110, properties: 10, farmlandHa: 0, economicLossM: 300 },
    officerSteps: [
      'Confirm the scene and call out urban search and rescue, fire service, police and ambulance teams.',
      'Establish a perimeter and keep an access route open for heavy equipment and casualties.',
      'Assess structural stability with engineers before rescuers enter.',
      'Coordinate triage, casualty evacuation and a family information point.',
      'Do not allow re-entry until the building is declared safe.',
    ],
  },
  {
    key: 'Landslide',
    slug: 'landslide',
    label: 'Landslide',
    icon: '⛰️',
    image: '/hazards/landslide.jpg',
    imageAlt: 'Rockslide on a hillside in Nigeria',
    imageSource: 'Wikimedia Commons (Bembety)',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Rockslides_in_Nigeria.jpg',
    description: 'Slope failure, rockfalls and mudslides after heavy rain.',
    forecast: 'Saturated slopes and steep terrain may fail further after heavy rain. Roads, homes and farms below the slope are most exposed.',
    impact: 'People buried or injured, blocked roads, destroyed homes and farms, and communities cut off from rescue routes.',
    action: 'Move away from the foot of slopes, avoid the affected road, and follow evacuation instructions.',
    steps: [
      'Move away from the base of the slope and from cracks, leaning trees or new springs of water.',
      'Do not cross the affected road or enter the debris; call emergency services with the exact location.',
      'Listen for official all-clear advice before returning, as further movement is possible.',
    ],
    partners: ['NEMA', 'State SEMA', 'Geological Survey', 'NiMet'],
    trigger: 'Slope movement or rockfall incident report',
    impactEstimate: { peopleAtRisk: 25000, deaths: 10, injured: 35, displaced: 4000, properties: 420, farmlandHa: 250, economicLossM: 520 },
    officerSteps: [
      'Assess slope stability with geologists before allowing rescuers near the debris.',
      'Evacuate downslope homes and close the affected road or route.',
      'Deploy search and rescue with digging tools, drones or dogs where available.',
      'Coordinate with SEMA, police, health teams and community volunteers.',
      'Monitor for further movement before allowing people to return.',
    ],
  },
  {
    key: 'Erosion',
    slug: 'erosion',
    label: 'Erosion',
    icon: '🪨',
    image: '/hazards/erosion.jpg',
    imageAlt: 'Gully erosion in Alor-Uno, Nsukka, Enugu State, Nigeria',
    imageSource: 'Wikimedia Commons (Baruch Omale)',
    imageSourceUrl: 'https://commons.wikimedia.org/wiki/File:Gully_erosion_in_Alor-Uno,_Nsukka,_Enugu_state_-_Nigeria.jpg',
    description: 'Gully, coastal and riverbank erosion threatening homes and roads.',
    forecast: 'Heavy rain and uncontrolled runoff may widen gullies and undercut roads, homes and farmland. Coastal and riverbank communities face steady land loss.',
    impact: 'Loss of homes, farmland and roads, displacement of households, and damage to water and power lines.',
    action: 'Keep away from the gully edge, do not build or farm on the verge, and report new cracks or collapses.',
    steps: [
      'Stay back from the gully edge and any cracks in the ground or walls; they can collapse without warning.',
      'Do not build, dump waste or farm on the verge; report new erosion to the local government and SEMA.',
      'Support drainage controls and follow any relocation advice for homes at risk.',
    ],
    partners: ['NEMA', 'State SEMA', 'Ministry of Environment', 'NiMet'],
    trigger: 'Gully or coastal erosion risk report',
    impactEstimate: { peopleAtRisk: 40000, deaths: 2, injured: 10, displaced: 3500, properties: 600, farmlandHa: 900, economicLossM: 480 },
    officerSteps: [
      'Assess the gully or coastline with engineers and the State SEMA.',
      'Evacuate homes at the edge and mark danger zones with barriers and signs.',
      'Coordinate drainage and road diversion with local government works teams.',
      'Document affected homes, farmland and access roads for relief planning.',
      'Hand over to longer-term erosion control and resettlement programmes.',
    ],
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

const LEVEL_IMPACT_FACTOR: Record<AlertLevel, number> = { normal: 0.25, watch: 0.55, warning: 1 };

export function estimateForLevel(estimate: ImpactEstimate, level: AlertLevel): ImpactEstimate {
  const factor = LEVEL_IMPACT_FACTOR[level];
  const scale = (value: number) => Math.round(value * factor);
  return {
    peopleAtRisk: scale(estimate.peopleAtRisk),
    deaths: scale(estimate.deaths),
    injured: scale(estimate.injured),
    displaced: scale(estimate.displaced),
    properties: scale(estimate.properties),
    farmlandHa: scale(estimate.farmlandHa),
    economicLossM: scale(estimate.economicLossM),
  };
}

export function sumEstimates(estimates: ImpactEstimate[]): ImpactEstimate {
  return estimates.reduce<ImpactEstimate>(
    (total, item) => ({
      peopleAtRisk: total.peopleAtRisk + item.peopleAtRisk,
      deaths: total.deaths + item.deaths,
      injured: total.injured + item.injured,
      displaced: total.displaced + item.displaced,
      properties: total.properties + item.properties,
      farmlandHa: total.farmlandHa + item.farmlandHa,
      economicLossM: total.economicLossM + item.economicLossM,
    }),
    { peopleAtRisk: 0, deaths: 0, injured: 0, displaced: 0, properties: 0, farmlandHa: 0, economicLossM: 0 },
  );
}
