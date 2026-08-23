import type { AlertEvent, HardwareNode, SensorArrayRow } from '../types';

export const hardwareNodes: HardwareNode[] = [
{
  id: 'hub',
  name: 'Vital Hub',
  detail: 'ESP32-S3 · firmware 4.2.1',
  status: 'online',
  metric: 'Uptime 41 d 06 h'
},
{
  id: 'gateway',
  name: 'Cloud Gateway',
  detail: 'MQTT over TLS · ap-south-1',
  status: 'online',
  metric: 'Latency 84 ms'
},
{
  id: 'power',
  name: 'Power & Backup',
  detail: 'Mains with 2200 mAh LiPo',
  status: 'online',
  metric: 'Battery 96%'
},
{
  id: 'relay',
  name: 'Exhaust Relay',
  detail: 'Channel 1 · 240 V AC',
  status: 'degraded',
  metric: 'Response 0.9 s (slow)'
},
{
  id: 'valve',
  name: 'Gas Cut-off Valve',
  detail: 'Solenoid · self-test daily',
  status: 'online',
  metric: 'Last test 04:00'
},
{
  id: 'siren',
  name: 'Local Siren',
  detail: 'Piezo 96 dB · bathroom ceiling',
  status: 'offline',
  metric: 'No handshake since 02:14'
}];


export const sensorArray: SensorArrayRow[] = [
{
  id: 'sa-1',
  channel: 'Carbon Monoxide',
  model: 'MQ-7',
  firmware: '2.4.0',
  lastCalibrated: 'Mar 04, 2026',
  drift: '+0.4%',
  status: 'online'
},
{
  id: 'sa-2',
  channel: 'LPG / Methane',
  model: 'MQ-6',
  firmware: '2.4.0',
  lastCalibrated: 'Mar 04, 2026',
  drift: '+1.1%',
  status: 'online'
},
{
  id: 'sa-3',
  channel: 'Oxygen',
  model: 'DFR-O2',
  firmware: '1.9.3',
  lastCalibrated: 'Feb 18, 2026',
  drift: '+2.9%',
  status: 'degraded'
},
{
  id: 'sa-4',
  channel: 'Temp / Humidity',
  model: 'DHT-22',
  firmware: '1.6.1',
  lastCalibrated: 'Mar 04, 2026',
  drift: '+0.2%',
  status: 'online'
}];


export const integrityLogs: AlertEvent[] = [
{
  id: 'LOG-9921',
  stage: 'fainting',
  headline: 'Siren handshake lost',
  detail: 'Ceiling siren stopped responding to heartbeat pings at 02:14.',
  timestamp: 'Today · 02:14',
  location: 'Bathroom 1',
  state: 'open'
},
{
  id: 'LOG-9918',
  stage: 'mid',
  headline: 'Exhaust relay slow to close',
  detail: 'Measured 0.9 s against a 0.4 s budget across three self-tests.',
  timestamp: 'Today · 04:02',
  location: 'Relay channel 1',
  state: 'acknowledged'
},
{
  id: 'LOG-9902',
  stage: 'mid',
  headline: 'O₂ head drift above tolerance',
  detail: 'Drift at +2.9%. Recalibration recommended within 7 days.',
  timestamp: 'Mar 09 · 04:00',
  location: 'Sensor head C',
  state: 'open'
},
{
  id: 'LOG-9887',
  stage: 'safe',
  headline: 'Firmware 4.2.1 installed',
  detail: 'Hub rebooted cleanly. All channels re-registered in 6 s.',
  timestamp: 'Mar 02 · 03:11',
  location: 'Vital Hub',
  state: 'resolved'
}];