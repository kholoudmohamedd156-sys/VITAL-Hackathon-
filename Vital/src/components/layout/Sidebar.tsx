import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  ActivityIcon,
  ClipboardListIcon,
  FlameIcon,
  HeartPulseIcon,
  LayoutDashboardIcon,
  LogOutIcon,
  PhoneCallIcon,
  RouterIcon,
  ShieldIcon,
  SlidersHorizontalIcon,
  UserIcon } from
'lucide-react';

const NAV = [
{ to: '/', label: 'Dashboard', icon: LayoutDashboardIcon },
{ to: '/history', label: 'Sensor History', icon: ActivityIcon },
{ to: '/contacts', label: 'Emergency Contacts', icon: PhoneCallIcon },
{ to: '/medical', label: 'Medical Profile', icon: HeartPulseIcon },
{ to: '/settings', label: 'Bathroom Settings', icon: SlidersHorizontalIcon },
{ to: '/heater', label: 'Gas Heater Status', icon: FlameIcon },
{ to: '/system', label: 'System Health', icon: ClipboardListIcon },
{ to: '/profile', label: 'User Profile', icon: UserIcon }];


export function Sidebar() {
  return (
    <aside className="flex w-[248px] shrink-0 flex-col bg-navy-900 px-4 py-6">
      <div className="mb-8 flex items-start gap-3 px-2">
        <ShieldIcon
          className="mt-0.5 h-6 w-6 shrink-0 text-[#A9B58C]"
          strokeWidth={1.5}
          aria-hidden="true" />
        
        <div>
          <p className="font-serif text-xl font-semibold leading-none text-white">
            Vital
          </p>
          <p className="mt-1.5 text-[9px] font-semibold uppercase tracking-micro text-muted-slate">
            AI Safety System
          </p>
        </div>
      </div>

      <nav aria-label="Primary" className="flex-1">
        <ul className="space-y-0.5">
          {NAV.map((item) =>
          <li key={item.to}>
              <NavLink
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-3 py-2.5 font-sans text-[13px] transition-[background-color,color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] ${
              isActive ?
              'bg-navy-800 font-semibold text-white' :
              'text-muted-slateLight hover:bg-navy-800/50 hover:text-white'}`

              }>
              
                {({ isActive }) =>
              <>
                    <item.icon
                  className={`h-[18px] w-[18px] shrink-0 ${
                  isActive ? 'text-white' : 'text-muted-slate'}`
                  }
                  strokeWidth={1.5}
                  aria-hidden="true" />
                
                    <span className="whitespace-nowrap">{item.label}</span>
                  </>
              }
              </NavLink>
            </li>
          )}
        </ul>
      </nav>

      <NavLink
        to="/login"
        className="mt-4 flex items-center gap-3 rounded-lg px-3 py-2.5 font-sans text-[13px] text-muted-slateLight transition-colors duration-150 hover:text-white">
        
        <LogOutIcon
          className="h-[18px] w-[18px] text-muted-slate"
          strokeWidth={1.5}
          aria-hidden="true" />
        
        Log out
      </NavLink>

      <div className="mt-3 rounded-lg bg-navy-800 px-3 py-3">
        <div className="flex items-center gap-2.5">
          <RouterIcon
            className="h-4 w-4 shrink-0 text-[#A9B58C]"
            strokeWidth={1.5}
            aria-hidden="true" />
          
          <div className="min-w-0">
            <p className="text-[11px] font-semibold text-white">Hub online</p>
            <p className="truncate text-[10px] text-muted-slate">
              Gateway · 4 sensors
            </p>
          </div>
        </div>
      </div>
    </aside>);

}