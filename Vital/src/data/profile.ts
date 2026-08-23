import type { HealthFeature } from '../types';

export const healthFeatures: HealthFeature[] = [
{
  id: 'asthma',
  label: 'Asthma',
  description: 'Lowers CO and humidity thresholds by 30%.',
  active: true
},
{
  id: 'copd',
  label: 'COPD',
  description: 'Escalates to Breathing Difficulty one stage earlier.',
  active: false
},
{
  id: 'heart-disease',
  label: 'Heart disease',
  description: 'Adds pulse-check prompt and faster contact escalation.',
  active: true
},
{
  id: 'hypertension',
  label: 'Hypertension',
  description: 'Caps bathroom temperature alerts at 32 °C.',
  active: true
},
{
  id: 'respiratory-sensitivity',
  label: 'Respiratory sensitivity',
  description: 'Flags irritant build-up before clinical thresholds.',
  active: true
},
{
  id: 'baseline-spo2',
  label: 'Baseline SpO2',
  description: 'Compares live oxygen exposure against 97% baseline.',
  active: true
},
{
  id: 'respiratory-rate',
  label: 'Respiratory rate',
  description: 'Uses 16 breaths/min to model inhaled dose.',
  active: false
},
{
  id: 'heart-rate',
  label: 'Heart rate',
  description: 'Uses 74 bpm resting rate in the exposure model.',
  active: false
}];


export const vitals = [
{ id: 'age', label: 'Age', value: '68', unit: 'years' },
{ id: 'weight', label: 'Weight', value: '61', unit: 'kg' },
{ id: 'height', label: 'Height', value: '162', unit: 'cm' },
{ id: 'resting-hr', label: 'Resting heart rate', value: '74', unit: 'bpm' },
{ id: 'spo2', label: 'Baseline SpO₂', value: '97', unit: '%' },
{ id: 'resp-rate', label: 'Respiratory rate', value: '16', unit: '/min' }];


export const customDiseases = ['Chronic bronchitis', 'Vertigo'];