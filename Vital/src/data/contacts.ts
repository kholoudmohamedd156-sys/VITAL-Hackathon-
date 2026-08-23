import type { EmergencyContact } from '../types';

export const emergencyContacts: EmergencyContact[] = [
{
  id: 'ec-1',
  name: 'Ananya Rao',
  relation: 'Daughter',
  phone: '+91 98450 22188',
  email: 'ananya.rao@gmail.com',
  priority: 1,
  channels: ['Call', 'SMS', 'Push'],
  verified: true
},
{
  id: 'ec-2',
  name: 'Dr. Vikram Menon',
  relation: 'Family physician',
  phone: '+91 99001 74520',
  email: 'menon.clinic@sunrisecare.in',
  priority: 2,
  channels: ['Call', 'SMS'],
  verified: true
},
{
  id: 'ec-3',
  name: 'Sunrise Residency Security',
  relation: 'Building desk · Flat 402',
  phone: '+91 80 4122 9000',
  email: 'desk@sunriseresidency.in',
  priority: 3,
  channels: ['Call'],
  verified: true
},
{
  id: 'ec-4',
  name: 'Rahul Rao',
  relation: 'Son',
  phone: '+91 90080 41163',
  email: 'rahul.rao@outlook.com',
  priority: 4,
  channels: ['SMS', 'Push'],
  verified: false
}];