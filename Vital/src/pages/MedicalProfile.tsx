import React, { useState } from 'react';
import { PlusIcon, XIcon } from 'lucide-react';
import { PageHeader } from '../components/layout/PageHeader';
import { Button } from '../components/ui/Button';
import { Card, CardHeader } from '../components/ui/Card';
import { Field, Toggle, inputClass } from '../components/ui/Field';
import { customDiseases, healthFeatures, vitals } from '../data/profile';

export function MedicalProfile() {
  const [features, setFeatures] = useState(healthFeatures);
  const [diseases, setDiseases] = useState(customDiseases);
  const [draft, setDraft] = useState('');
  const [adding, setAdding] = useState(false);

  const activeCount = features.filter((f) => f.active).length;

  return (
    <>
      <PageHeader
        title="Medical Profile"
        context="Lakshmi Rao · severity thresholds are tuned to this profile"
        action={<Button>Save profile</Button>} />
      

      <div className="grid gap-5 lg:grid-cols-[1fr_1.05fr] lg:items-start">
        <Card>
          <CardHeader title="Personal information" microLabel="Occupant" />
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Full name" htmlFor="mp-name">
              <input id="mp-name" className={inputClass} defaultValue="Lakshmi Rao" />
            </Field>
            <Field label="Date of birth" htmlFor="mp-dob">
              <input
                id="mp-dob"
                type="date"
                className={inputClass}
                defaultValue="1958-04-19" />
              
            </Field>
            <Field label="Blood group" htmlFor="mp-blood">
              <input id="mp-blood" className={inputClass} defaultValue="B+" />
            </Field>
            <Field label="Primary physician" htmlFor="mp-doc">
              <input
                id="mp-doc"
                className={inputClass}
                defaultValue="Dr. Vikram Menon" />
              
            </Field>
            <Field
              label="Current medication"
              htmlFor="mp-meds"
              className="sm:col-span-2"
              hint="Shared with responders during a Stage 5 or 6 escalation.">
              
              <textarea
                id="mp-meds"
                rows={3}
                className={`${inputClass} h-auto py-2.5`}
                defaultValue="Salbutamol inhaler (as needed), Amlodipine 5 mg daily" />
              
            </Field>
            <Field
              label="Known allergies"
              htmlFor="mp-allergy"
              className="sm:col-span-2">
              
              <input
                id="mp-allergy"
                className={inputClass}
                defaultValue="Penicillin, dust mites" />
              
            </Field>
          </div>
        </Card>

        <Card>
          <CardHeader
            title="Health features"
            microLabel={`${activeCount} of ${features.length} active`} />
          
          <p className="-mt-2 mb-3 font-sans text-xs leading-relaxed text-muted-warm">
            Each active feature tightens the thresholds that move Bathroom 1 up the
            severity scale.
          </p>

          <div>
            {features.map((f) =>
            <div
              key={f.id}
              className="flex items-center justify-between gap-4 border-b border-hairline py-3.5">
              
                <span className="font-sans text-sm font-medium text-navy-ink">
                  {f.label}
                </span>
                <Toggle
                label={f.label}
                active={f.active}
                onChange={() =>
                setFeatures((prev) =>
                prev.map((p) =>
                p.id === f.id ? { ...p, active: !p.active } : p
                )
                )
                } />
              
              </div>
            )}
          </div>

          <div className="mt-6">
            <p className="micro-label mb-3">Vitals</p>
            <div className="grid gap-4 sm:grid-cols-3">
              {vitals.map((v) =>
              <Field key={v.id} label={`${v.label} (${v.unit})`} htmlFor={`v-${v.id}`}>
                  <input
                  id={`v-${v.id}`}
                  className={inputClass}
                  defaultValue={v.value} />
                
                </Field>
              )}
            </div>
          </div>

          <div className="mt-6 border-t border-hairline pt-5">
            <p className="micro-label mb-3">Custom conditions</p>
            <ul className="mb-4 flex flex-wrap gap-2">
              {diseases.map((d) =>
              <li
                key={d}
                className="flex items-center gap-2 rounded-full border border-hairline bg-cream-alt px-3 py-1.5 font-sans text-xs font-medium text-navy-body">
                
                  {d}
                  <button
                  type="button"
                  aria-label={`Remove ${d}`}
                  onClick={() => setDiseases((prev) => prev.filter((x) => x !== d))}
                  className="text-muted-warm transition-colors duration-150 hover:text-status-critical">
                  
                    <XIcon className="h-3.5 w-3.5" strokeWidth={1.5} />
                  </button>
                </li>
              )}
            </ul>

            {adding ?
            <form
              className="flex gap-2"
              onSubmit={(e) => {
                e.preventDefault();
                if (!draft.trim()) return;
                setDiseases((prev) => [...prev, draft.trim()]);
                setDraft('');
                setAdding(false);
              }}>
              
                <input
                autoFocus
                className={inputClass}
                placeholder="Condition name"
                value={draft}
                onChange={(e) => setDraft(e.target.value)} />
              
                <Button type="submit" size="sm">
                  Add
                </Button>
              </form> :

            <Button variant="ghost" size="sm" onClick={() => setAdding(true)}>
                <PlusIcon className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                Add custom disease
              </Button>
            }
          </div>
        </Card>
      </div>
    </>);

}