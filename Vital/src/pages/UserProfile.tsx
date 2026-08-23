import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { LogOutIcon } from 'lucide-react';
import { PageHeader } from '../components/layout/PageHeader';
import { Button } from '../components/ui/Button';
import { Card, CardHeader } from '../components/ui/Card';
import { Field, ToggleRow, inputClass } from '../components/ui/Field';

const NOTIFICATIONS = [
{
  id: 'push',
  label: 'Push notifications',
  description: 'Stage 2 and above on this device.',
  active: true
},
{
  id: 'sms',
  label: 'SMS fallback',
  description: 'Sent when push is not acknowledged in 15 s.',
  active: true
},
{
  id: 'digest',
  label: 'Weekly digest email',
  description: 'Summary of sessions, drift, and maintenance.',
  active: false
},
{
  id: 'quiet',
  label: 'Quiet hours',
  description: 'Mutes Stage 1–2 notices between 23:00 and 06:00.',
  active: true
}];


export function UserProfile() {
  const [prefs, setPrefs] = useState(NOTIFICATIONS);

  return (
    <>
      <PageHeader
        title="User Profile"
        context="Ananya Rao · household administrator"
        action={<Button>Save changes</Button>} />
      

      <div className="grid gap-5 lg:grid-cols-[1.15fr_1fr] lg:items-start">
        <Card>
          <CardHeader title="Account details" microLabel="Administrator" />
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Full name" htmlFor="up-name">
              <input id="up-name" className={inputClass} defaultValue="Ananya Rao" />
            </Field>
            <Field label="Relationship to occupant" htmlFor="up-rel">
              <input id="up-rel" className={inputClass} defaultValue="Daughter" />
            </Field>
            <Field label="Email address" htmlFor="up-email">
              <input
                id="up-email"
                type="email"
                className={inputClass}
                defaultValue="ananya.rao@gmail.com" />
              
            </Field>
            <Field label="Mobile number" htmlFor="up-phone">
              <input
                id="up-phone"
                className={inputClass}
                defaultValue="+91 98450 22188" />
              
            </Field>
            <Field label="Monitored residence" htmlFor="up-res" className="sm:col-span-2">
              <input
                id="up-res"
                className={inputClass}
                defaultValue="Sunrise Residency, Flat 402, Bengaluru" />
              
            </Field>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-5">
            <p className="font-sans text-xs text-muted-warm">
              Signed in on 2 devices · last login today 06:52
            </p>
            <Link to="/login">
              <Button variant="outline" size="sm">
                <LogOutIcon className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                Log out
              </Button>
            </Link>
          </div>
        </Card>

        <Card>
          <CardHeader title="Notifications" microLabel="Alert delivery" />
          <div>
            {prefs.map((p) =>
            <ToggleRow
              key={p.id}
              label={p.label}
              description={p.description}
              active={p.active}
              onChange={() =>
              setPrefs((prev) =>
              prev.map((x) =>
              x.id === p.id ? { ...x, active: !x.active } : x
              )
              )
              } />

            )}
          </div>
          <p className="mt-5 border-t border-hairline pt-4 font-sans text-xs leading-relaxed text-muted-warm">
            Stage 5 and 6 alerts always call and message every verified contact,
            regardless of these preferences.
          </p>
        </Card>
      </div>
    </>);

}