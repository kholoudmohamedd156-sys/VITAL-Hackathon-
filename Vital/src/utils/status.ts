import type { Stage, StageKey } from '../types';

export const STAGES: Record<StageKey, Stage> = {
  safe: {
    key: 'safe',
    level: 1,
    label: 'Safe',
    color: '#2F9E63',
    textColor: '#1F7A4D',
    summary: 'Air quality is normal. No action needed.',
    urgent: false
  },
  mid: {
    key: 'mid',
    level: 2,
    label: 'Mid Discomfort',
    color: '#D99A2B',
    textColor: '#96660F',
    summary: 'Mild irritation likely. Ventilation recommended.',
    urgent: false
  },
  breathing: {
    key: 'breathing',
    level: 3,
    label: 'Breathing Difficulty',
    color: '#E07A2C',
    textColor: '#9C4E10',
    summary: 'Breathing may be laboured. Exhaust engaged automatically.',
    urgent: false
  },
  fainting: {
    key: 'fainting',
    level: 4,
    label: 'Fainting Risk',
    color: '#D14E2E',
    textColor: '#96311A',
    summary: 'Loss of consciousness possible. Occupant should exit now.',
    urgent: false
  },
  critical: {
    key: 'critical',
    level: 5,
    label: 'Critical Emergency',
    color: '#C0453A',
    textColor: '#8E2A22',
    summary: 'Emergency contacts alerted. Immediate intervention required.',
    urgent: true
  },
  death: {
    key: 'death',
    level: 6,
    label: 'Death Risk',
    color: '#9E2A2A',
    textColor: '#7A1C1C',
    summary: 'Lethal exposure threshold. Emergency services dispatched.',
    urgent: true
  }
};

export const STAGE_ORDER: StageKey[] = [
'safe',
'mid',
'breathing',
'fainting',
'critical',
'death'];


/** Hex color with an alpha suffix, for soft tinted fills. */
export function tint(hex: string, alpha: number): string {
  const a = Math.round(Math.min(Math.max(alpha, 0), 1) * 255).
  toString(16).
  padStart(2, '0');
  return `${hex}${a}`;
}

export const HARDWARE_STATUS: Record<
  'online' | 'degraded' | 'offline',
  {label: string;color: string;}> =
{
  online: { label: 'Online', color: '#2F9E63' },
  degraded: { label: 'Degraded', color: '#D99A2B' },
  offline: { label: 'Offline', color: '#C0453A' }
};

export const CHANNEL_COLORS = {
  co: '#C0453A',
  lpg: '#E07A2C',
  o2: '#2F9E63',
  temp: '#D99A2B',
  humidity: '#243654'
} as const;