export type AlertLevel = 'warning' | 'watch' | 'normal';

export interface StateStatus {
  id: string;
  name: string;
  level: AlertLevel;
  forecast: string;
  waterLevel: string;
  humidity: string;
  rainfall: string;
  trigger: string;
  source: string;
  updatedAt: string;
  confidence: 'High' | 'Medium' | 'Low';
  approval: 'Approved' | 'Pending review';
}

export interface HazardEvent {
  id: string;
  title: string;
  state: string;
  level: AlertLevel;
  type: 'Flood' | 'Boat' | 'Rain' | 'Wind' | 'Conflict' | 'Fire' | 'RoadCrash' | 'BuildingCollapse' | 'Landslide' | 'Erosion' | 'Other';
  lat: number;
  lng: number;
  lga?: string;
  time: string;
  source: string;
  summary: string;
}

export interface AgencyFlow {
  agency: string;
  role: string;
  sends: string;
  receives: string;
  status: 'Connected' | 'Ready to connect' | 'Not configured';
  lastSync: string;
}

export interface FeedSnapshot {
  live: boolean;
  generatedAt: string;
  notice?: string;
  states: StateStatus[];
  hazards: HazardEvent[];
  flows: AgencyFlow[];
  notifications: string[];
}
