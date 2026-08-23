import React from 'react';

interface FieldProps {
  label: string;
  hint?: string;
  htmlFor?: string;
  children: React.ReactNode;
  className?: string;
}

export function Field({ label, hint, htmlFor, children, className = '' }: FieldProps) {
  return (
    <div className={className}>
      <label htmlFor={htmlFor} className="micro-label mb-2 block">
        {label}
      </label>
      {children}
      {hint ?
      <p className="mt-1.5 font-sans text-xs text-muted-warm">{hint}</p> :
      null}
    </div>);

}

export const inputClass =
'h-10 w-full rounded-lg border border-hairline bg-cream-alt px-3 font-sans text-sm text-navy-body outline-none transition-[border-color,box-shadow] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] placeholder:text-muted-warm/70 focus:border-status-safe focus:shadow-[0_0_0_3px_rgba(47,158,99,0.18)]';

export const selectClass = `${inputClass} appearance-none pr-8`;

interface ToggleProps {
  active: boolean;
  onChange: () => void;
  label: string;
}

/** iOS-style capsule switch: 48×26 track, light-gray knob. */
export function Toggle({ active, onChange, label }: ToggleProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={active}
      aria-label={label}
      onClick={onChange}
      className="relative h-[26px] w-12 shrink-0 rounded-full transition-colors duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-status-safe/50 focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
      style={{ backgroundColor: active ? '#2F9E63' : '#E4DACB' }}>
      
      <span
        className="absolute left-[3px] top-[3px] h-5 w-5 rounded-full transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)]"
        style={{
          backgroundColor: '#EDE9E0',
          transform: active ? 'translateX(22px)' : 'translateX(0px)'
        }} />
      
    </button>);

}

interface ToggleRowProps {
  label: string;
  description?: string;
  active: boolean;
  onChange: () => void;
}

export function ToggleRow({ label, description, active, onChange }: ToggleRowProps) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-hairline py-3.5 last:border-b-0">
      <div className="min-w-0">
        <p className="font-sans text-sm font-semibold text-navy-ink">{label}</p>
        {description ?
        <p className="mt-0.5 font-sans text-xs text-muted-warm">{description}</p> :
        null}
      </div>
      <Toggle active={active} onChange={onChange} label={label} />
    </div>);

}