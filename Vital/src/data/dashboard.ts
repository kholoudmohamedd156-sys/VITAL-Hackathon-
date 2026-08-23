import type { AlertEvent, MetricReading, TrendPoint } from '../types';

export const metrics: MetricReading[] = [
{
  id: 'co',
  title: 'Carbon Monoxide',
  sensorModel: 'MQ-7 · head A',
  value: 44,
  unit: 'ppm',
  min: 0,
  max: 120,
  safeMax: 35,
  warnMax: 70,
  safeCaption: 'Safe below 35 ppm · alert at 70 ppm'
},
{
  id: 'lpg',
  title: 'LPG Concentration',
  sensorModel: 'MQ-6 · head B',
  value: 240,
  unit: 'ppm',
  min: 0,
  max: 1000,
  safeMax: 300,
  warnMax: 600,
  safeCaption: 'Safe below 300 ppm · alert at 600 ppm'
},
{
  id: 'o2',
  title: 'Oxygen',
  sensorModel: 'DFR-O2 · head C',
  value: 20.1,
  unit: '%',
  min: 14,
  max: 23,
  safeMax: 19.5,
  warnMax: 17.5,
  safeCaption: 'Safe above 19.5% · alert below 17.5%',
  invertZones: true
},
{
  id: 'temp',
  title: 'Temperature',
  sensorModel: 'DHT-22 · head D',
  value: 29.6,
  unit: '°C',
  min: 10,
  max: 55,
  safeMax: 34,
  warnMax: 42,
  safeCaption: 'Comfort range 18–34 °C · alert at 42 °C'
}];


export interface EnvironmentCard {
  id: string;
  icon:
  'occupancy' |
  'dimensions' |
  'heaterAge' |
  'maintenance' |
  'ventilation' |
  'airflow' |
  'humidity' |
  'response' |
  'relay';
  microLabel: string;
  headline: string;
  detail: string;
  tag: string;
  tagStage: 'safe' | 'mid' | 'breathing' | 'neutral';
}

export const environmentCards: EnvironmentCard[] = [
{
  id: 'occupancy',
  icon: 'occupancy',
  microLabel: 'Occupancy',
  headline: 'Person present',
  detail: 'Lakshmi Rao · in room 15 min, motion 40 s ago.',
  tag: 'Occupied',
  tagStage: 'mid'
},
{
  id: 'dimensions',
  icon: 'dimensions',
  microLabel: 'Room dimensions',
  headline: '11.7 m³',
  detail: '2.4 × 1.8 × 2.7 m · compact enclosure.',
  tag: 'Small room',
  tagStage: 'neutral'
},
{
  id: 'heater-age',
  icon: 'heaterAge',
  microLabel: 'Heater age',
  headline: '2.6 years',
  detail: 'Installed Aug 2023 · 1,420 of 4,000 rated hours.',
  tag: 'Within life',
  tagStage: 'safe'
},
{
  id: 'maintenance',
  icon: 'maintenance',
  microLabel: 'Maintenance status',
  headline: 'Service due Apr 12',
  detail: 'Flue seal replaced Mar 07 · injector check pending.',
  tag: 'Needs booking',
  tagStage: 'mid'
},
{
  id: 'ventilation',
  icon: 'ventilation',
  microLabel: 'Ventilation · season',
  headline: 'Partially open',
  detail: 'Winter profile · window kept closed on cold mornings.',
  tag: 'Reduced',
  tagStage: 'mid'
},
{
  id: 'airflow',
  icon: 'airflow',
  microLabel: 'Temperature & airflow',
  headline: '29.6 °C · 8.9 ACH',
  detail: 'Steam load high, exhaust clearing at rated speed.',
  tag: 'Elevated',
  tagStage: 'mid'
},
{
  id: 'humidity',
  icon: 'humidity',
  microLabel: 'Humidity',
  headline: '82%',
  detail: 'Above the 75% comfort ceiling for 6 minutes.',
  tag: 'High',
  tagStage: 'breathing'
},
{
  id: 'response',
  icon: 'response',
  microLabel: 'Alert response time',
  headline: '11 s average',
  detail: 'Across the last 12 escalations to primary contact.',
  tag: 'Nominal',
  tagStage: 'safe'
},
{
  id: 'relay',
  icon: 'relay',
  microLabel: 'Exhaust relay status',
  headline: 'Engaged · auto',
  detail: 'Triggered at 07:12. Running until CO clears 20 ppm.',
  tag: 'Active',
  tagStage: 'mid'
}];


export const aiAssessment = {
  narrative:
  'Carbon monoxide has held between 38 and 44 ppm for six minutes while the burner runs, with humidity at 82% and the window only partially open. In an 11.7 m³ room this combination raises inhaled dose faster than the readings alone suggest, and the occupant\'s asthma profile lowers the discomfort threshold by roughly a third. Oxygen remains within range at 20.1%, so this reads as a ventilation shortfall rather than a heater fault.',
  recommendation:
  'Open the window fully and keep the exhaust running for eight minutes after the shower ends. If CO does not fall below 25 ppm within four minutes, end the session and check the flue joint replaced on Mar 07.',
  crossReferenced: [
  'Live readings from four sensor heads (30 s sampling)',
  'Medical profile: asthma, heart disease, baseline SpO₂ 97%',
  'Room volume and derived 8.9 air changes / hour',
  'Heater service history and flue-seal repair on Mar 07']

};

export const recentAlerts: AlertEvent[] = [
{
  id: 'EVT-2418',
  stage: 'mid',
  headline: 'CO rise during morning shower',
  detail: 'Holding at 44 ppm for 6 min. Exhaust relay engaged automatically.',
  timestamp: 'Today · 07:12',
  location: 'Bathroom 1',
  state: 'open'
},
{
  id: 'EVT-2411',
  stage: 'breathing',
  headline: 'Ventilation blocked, oxygen dipped',
  detail: 'O₂ fell to 18.9% with window closed. Occupant exited after 90 s.',
  timestamp: 'Yesterday · 21:48',
  location: 'Bathroom 1',
  state: 'acknowledged'
},
{
  id: 'EVT-2402',
  stage: 'critical',
  headline: 'Heater flue leak detected',
  detail: 'CO reached 96 ppm. Primary contact notified in 11 s. Gas valve cut.',
  timestamp: 'Mar 06 · 19:03',
  location: 'Bathroom 1',
  state: 'resolved'
},
{
  id: 'EVT-2390',
  stage: 'safe',
  headline: 'Calibration cycle completed',
  detail: 'All four sensor heads returned to baseline within tolerance.',
  timestamp: 'Mar 04 · 09:20',
  location: 'Hub · Gateway',
  state: 'resolved'
}];


export const trend24h: TrendPoint[] = [
{ t: '00:00', co: 4, lpg: 60, o2: 20.9, temp: 24.1, humidity: 58 },
{ t: '02:00', co: 3, lpg: 55, o2: 20.9, temp: 23.6, humidity: 60 },
{ t: '04:00', co: 5, lpg: 62, o2: 20.9, temp: 23.9, humidity: 61 },
{ t: '06:00', co: 12, lpg: 110, o2: 20.6, temp: 26.2, humidity: 71 },
{ t: '07:00', co: 44, lpg: 240, o2: 20.1, temp: 29.6, humidity: 82 },
{ t: '09:00', co: 18, lpg: 130, o2: 20.4, temp: 27.1, humidity: 74 },
{ t: '11:00', co: 8, lpg: 90, o2: 20.8, temp: 26.6, humidity: 67 },
{ t: '13:00', co: 7, lpg: 84, o2: 20.8, temp: 26.4, humidity: 65 },
{ t: '15:00', co: 6, lpg: 79, o2: 20.8, temp: 27.0, humidity: 63 },
{ t: '17:00', co: 8, lpg: 88, o2: 20.7, temp: 27.8, humidity: 66 },
{ t: '19:00', co: 14, lpg: 120, o2: 20.5, temp: 28.6, humidity: 72 },
{ t: '21:00', co: 33, lpg: 188, o2: 20.1, temp: 29.4, humidity: 79 },
{ t: '23:00', co: 6, lpg: 92, o2: 20.7, temp: 27.4, humidity: 66 }];


export const channelSummaries = [
{
  id: 'co',
  label: 'Carbon Monoxide',
  average: '12.9',
  unit: 'ppm',
  peak: '44 ppm at 07:00',
  low: '3 ppm at 02:00'
},
{
  id: 'lpg',
  label: 'LPG',
  average: '107',
  unit: 'ppm',
  peak: '240 ppm at 07:00',
  low: '55 ppm at 02:00'
},
{
  id: 'o2',
  label: 'Oxygen',
  average: '20.6',
  unit: '%',
  peak: '20.9% at 00:00',
  low: '20.1% at 07:00'
},
{
  id: 'temp',
  label: 'Temperature',
  average: '26.8',
  unit: '°C',
  peak: '29.6 °C at 07:00',
  low: '23.6 °C at 02:00'
},
{
  id: 'humidity',
  label: 'Humidity',
  average: '68.1',
  unit: '%',
  peak: '82% at 07:00',
  low: '58% at 00:00'
},
{
  id: 'occupancy',
  label: 'Occupancy',
  average: '2.1',
  unit: 'sessions/day',
  peak: '3 sessions on Mar 09',
  low: '1 session on Mar 05'
},
{
  id: 'heater',
  label: 'Heater Status',
  average: '38',
  unit: 'min/day',
  peak: '61 min on Mar 09',
  low: '18 min on Mar 05'
}];