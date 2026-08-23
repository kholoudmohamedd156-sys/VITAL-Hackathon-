import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CheckIcon } from 'lucide-react';
import { AuthShell } from '../components/layout/AuthShell';
import { Button } from '../components/ui/Button';
import { Field, inputClass } from '../components/ui/Field';
import { healthFeatures } from '../data/profile';

const STEPS = ['Personal details', 'Emergency contacts', 'Medical conditions'];

export function SignUp() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [conditions, setConditions] = useState<string[]>(['asthma']);

  function toggle(id: string) {
    setConditions((prev) =>
    prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]
    );
  }

  return (
    <AuthShell
      wide
      title="Set up your Vital household"
      subtitle={`Step ${step + 1} of 3 · ${STEPS[step]}`}
      footer={
      <>
          Already registered?{' '}
          <Link
          to="/login"
          className="font-semibold text-navy-ink underline decoration-navy-900/30 underline-offset-4 hover:decoration-navy-900">
          
            Sign in
          </Link>
        </>
      }>
      
      <ol className="mb-8 flex items-center gap-2" aria-label="Progress">
        {STEPS.map((label, i) => {
          const done = i < step;
          const active = i === step;
          return (
            <li key={label} className="flex flex-1 items-center gap-2">
              <span
                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border font-sans text-[11px] font-semibold ${
                done ?
                'border-status-safe bg-status-safe text-white' :
                active ?
                'border-navy-900 text-navy-ink' :
                'border-hairline text-muted-warm'}`
                }>
                
                {done ? <CheckIcon className="h-3.5 w-3.5" strokeWidth={2} /> : i + 1}
              </span>
              <span
                className={`hidden truncate font-sans text-xs sm:block ${
                active ? 'font-semibold text-navy-ink' : 'text-muted-warm'}`
                }>
                
                {label}
              </span>
              {i < STEPS.length - 1 ?
              <span
                className="h-px flex-1"
                style={{ backgroundColor: done ? '#2F9E63' : '#E4DACB' }}
                aria-hidden="true" /> :

              null}
            </li>);

        })}
      </ol>

      {step === 0 ?
      <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Full name" htmlFor="su-name">
            <input id="su-name" className={inputClass} placeholder="Lakshmi Rao" />
          </Field>
          <Field label="Email address" htmlFor="su-email">
            <input
            id="su-email"
            type="email"
            className={inputClass}
            placeholder="you@example.com" />
          
          </Field>
          <Field label="Mobile number" htmlFor="su-phone">
            <input id="su-phone" className={inputClass} placeholder="+91 98450 22188" />
          </Field>
          <Field label="Password" htmlFor="su-pass" hint="Minimum 8 characters.">
            <input
            id="su-pass"
            type="password"
            className={inputClass}
            placeholder="••••••••" />
          
          </Field>
          <Field
          label="Residence"
          htmlFor="su-address"
          className="sm:col-span-2"
          hint="Used to route emergency services to the right flat.">
          
            <input
            id="su-address"
            className={inputClass}
            placeholder="Sunrise Residency, Flat 402, Bengaluru" />
          
          </Field>
        </div> :
      null}

      {step === 1 ?
      <div className="space-y-6">
          {[1, 2].map((n) =>
        <div key={n}>
              <p className="micro-label mb-3">
                {n === 1 ? 'Primary contact' : 'Secondary contact'}
              </p>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Name" htmlFor={`ec-name-${n}`}>
                  <input id={`ec-name-${n}`} className={inputClass} />
                </Field>
                <Field label="Relationship" htmlFor={`ec-rel-${n}`}>
                  <input id={`ec-rel-${n}`} className={inputClass} />
                </Field>
                <Field label="Phone" htmlFor={`ec-phone-${n}`}>
                  <input id={`ec-phone-${n}`} className={inputClass} />
                </Field>
                <Field label="Email" htmlFor={`ec-email-${n}`}>
                  <input id={`ec-email-${n}`} type="email" className={inputClass} />
                </Field>
              </div>
            </div>
        )}
        </div> :
      null}

      {step === 2 ?
      <fieldset>
          <legend className="micro-label mb-3">
            Conditions that affect alert thresholds
          </legend>
          <div className="grid gap-2 sm:grid-cols-2">
            {healthFeatures.slice(0, 5).map((f) => {
            const checked = conditions.includes(f.id);
            return (
              <label
                key={f.id}
                className={`flex cursor-pointer items-start gap-3 rounded-lg border p-3 transition-[border-color,background-color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                checked ?
                'border-status-safe bg-status-safe/[0.07]' :
                'border-hairline bg-cream-alt hover:border-navy-900/30'}`
                }>
                
                  <input
                  type="checkbox"
                  className="mt-0.5 h-4 w-4 shrink-0 rounded border-hairline accent-status-safe"
                  checked={checked}
                  onChange={() => toggle(f.id)} />
                
                  <span>
                    <span className="block font-sans text-sm font-semibold text-navy-ink">
                      {f.label}
                    </span>
                    <span className="mt-0.5 block font-sans text-xs text-muted-warm">
                      {f.description}
                    </span>
                  </span>
                </label>);

          })}
          </div>
        </fieldset> :
      null}

      <div className="mt-8 flex items-center justify-between gap-3 border-t border-hairline pt-6">
        <Button
          variant="quiet"
          onClick={() => setStep((s) => Math.max(0, s - 1))}
          disabled={step === 0}>
          
          Back
        </Button>
        <Button
          onClick={() =>
          step === STEPS.length - 1 ? navigate('/') : setStep((s) => s + 1)
          }>
          
          {step === STEPS.length - 1 ? 'Finish setup' : 'Continue'}
        </Button>
      </div>
    </AuthShell>);

}