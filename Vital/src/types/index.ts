export type StageKey =
'safe' |
'mid' |
'breathing' |
'fainting' |
'critical' |
'death';

export interface Stage {
  key: StageKey;
  level: number;
  label: string;
  /** Border + text + dot color */
  color: string;
  /** Slightly darker variant used for text on tinted backgrounds */
  textColor: string;
  /** Plain-language description of what this stage means */
  summary: string;
  /** Stronger fill treatment for the two most urgent stages */
  urgent: boolean;
}

export interface AlertEvent {
  id: string;
  stage: StageKey;
  headline: string;
  detail: string;
  timestamp: string;
  location: string;
  state: 'open' | 'acknowledged' | 'resolved';
}

export interface MetricReading {
  id: string;
  title: string;
  sensorModel: string;
  value: number;
  unit: string;
  min: number;
  max: number;
  safeMax: number;
  warnMax: number;
  safeCaption: string;
  invertZones?: boolean;
}

export interface EmergencyContact {
  id: string;
  name: string;
  relation: string;
  phone: string;
  email: string;
  priority: number;
  channels: string[];
  verified: boolean;
}

export interface HealthFeature {
  id: string;
  label: string;
  description: string;
  active: boolean;
}

export interface HardwareNode {
  id: string;
  name: string;
  detail: string;
  status: 'online' | 'degraded' | 'offline';
  metric: string;
}

export interface SensorArrayRow {
  id: string;
  channel: string;
  model: string;
  firmware: string;
  lastCalibrated: string;
  drift: string;
  status: 'online' | 'degraded' | 'offline';
}

export interface ShowerSession {
  id: string;
  date: string;
  time: string;
  occupant: string;
  duration: string;
  peakStage: StageKey;
  peakCo: number;
  exhaust: string;
}

export interface MaintenanceEntry {
  id: string;
  title: string;
  detail: string;
  date: string;
  stage: StageKey | 'neutral';
  done: boolean;
  technician: string;
}

export interface TrendPoint {
  t: string;
  co: number;
  lpg: number;
  o2: number;
  temp: number;
  humidity: number;
}