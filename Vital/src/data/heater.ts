import type { MaintenanceEntry } from '../types';

export const heaterAnalytics = {
  model: 'Bajaj Majesty Duetto Gas Geyser · 6 L',
  photo: "/6f3b113a-6473-4319-9f9f-31ff971f6b23.jpg",

  fuelType: 'LPG · natural draft flue',
  installed: 'Aug 14, 2023',
  ageYears: 2.6,
  expectedLifetimeYears: 8,
  lifetimeHours: 1420,
  ratedHours: 4000,
  remainingLifetime: '≈ 5.4 years',
  lastMaintenance: 'Mar 07, 2026 · flue seal replaced',
  nextMaintenance: 'Apr 12, 2026',
  cylinderConsumedPct: 62,
  burnEfficiency: '88%',
  flueDraft: 'Nominal',
  lastIgnition: 'Today · 07:04',
  gasFlow: '0.34 kg/h',
  badges: [
  { label: 'Needs Maintenance', stage: 'mid' as const },
  { label: 'Auto shutoff Armed', stage: 'safe' as const }]

};

export const heaterScores = [
{
  id: 'health',
  label: 'Health Score',
  value: 74,
  color: '#D99A2B',
  explanation: 'Flue repaired recently, but injector plate is overdue for cleaning.'
},
{
  id: 'efficiency',
  label: 'Efficiency Score',
  value: 88,
  color: '#2F9E63',
  explanation: 'Burn efficiency holding within 2% of the factory baseline.'
},
{
  id: 'risk',
  label: 'Risk Score',
  value: 38,
  color: '#E07A2C',
  explanation: 'Elevated by two CO events in the last 30 days on this appliance.'
}];


export const maintenanceTimeline: MaintenanceEntry[] = [
{
  id: 'mt-1',
  title: 'Flue seal replaced',
  detail: 'Leak at joint B resolved and pressure tested at 1.4 bar.',
  date: 'Mar 07, 2026 · 11:20',
  stage: 'critical',
  done: true,
  technician: 'Suresh K. · Sunrise Service Co.'
},
{
  id: 'mt-2',
  title: 'Burner cleaning',
  detail: 'Soot removed from injector plate. Efficiency recovered to 88%.',
  date: 'Jan 22, 2026 · 09:45',
  stage: 'mid',
  done: true,
  technician: 'Meera J. · Sunrise Service Co.'
},
{
  id: 'mt-3',
  title: 'Annual safety inspection',
  detail: 'Full gas-line and valve certification. Passed all checkpoints.',
  date: 'Oct 14, 2025 · 16:05',
  stage: 'safe',
  done: true,
  technician: 'Suresh K. · Sunrise Service Co.'
},
{
  id: 'mt-4',
  title: 'Next scheduled service',
  detail: 'Injector inspection and CO baseline re-test. Slot not booked yet.',
  date: 'Apr 12, 2026',
  stage: 'neutral',
  done: false,
  technician: 'Unassigned'
}];


export const replacementRecommendation = {
  narrative:
  'At 2.6 years the unit is well inside its rated life, and efficiency is still strong. However, two CO events in 30 days on a natural-draft flue in an 11.7 m³ room is the pattern that usually precedes a forced replacement. A sealed-combustion or electric unit would remove the flue as a failure point entirely.',
  cta: 'View recommended replacements'
};