import React from 'react';
import { CheckCircle2Icon, MailIcon, PhoneIcon, PlusIcon } from 'lucide-react';
import { PageHeader } from '../components/layout/PageHeader';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { emergencyContacts } from '../data/contacts';

export function EmergencyContacts() {
  return (
    <>
      <PageHeader
        title="Emergency Contacts"
        context="Escalation order used for Stage 4 and above"
        action={
        <Button>
            <PlusIcon className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            Add contact
          </Button>
        } />
      

      <Card className="mb-5" topBorderColor="#2F9E63">
        <p className="micro-label mb-2">Call priority</p>
        <p className="max-w-2xl font-sans text-sm text-navy-body">
          Vital calls contacts in order, waiting 20 seconds for an answer before moving
          down the list. Building security is always dialled in parallel at Stage 6.
        </p>
      </Card>

      <ul className="space-y-4">
        {emergencyContacts.map((c) => {
          const isPrimary = c.priority === 1;
          return (
            <li key={c.id}>
              <Card
                className={
                isPrimary ? 'border-l-[3px] border-l-status-safe' : undefined
                }>
                
                <div className="flex flex-wrap items-start justify-between gap-5">
                  <div className="flex min-w-0 items-start gap-4">
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-serif text-base font-bold ${
                      isPrimary ?
                      'bg-status-safe text-white' :
                      'border border-hairline bg-cream-alt text-navy-body'}`
                      }
                      aria-hidden="true">
                      
                      {c.priority}
                    </span>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h2 className="font-serif text-lg font-semibold text-navy-ink">
                          {c.name}
                        </h2>
                        {isPrimary ?
                        <span className="rounded-full border border-status-safe/40 bg-status-safe/[0.12] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-micro text-status-safeText">
                            Primary
                          </span> :
                        null}
                        {c.verified ?
                        <span className="inline-flex items-center gap-1 font-sans text-[11px] text-status-safeText">
                            <CheckCircle2Icon
                            className="h-3.5 w-3.5"
                            strokeWidth={1.5}
                            aria-hidden="true" />
                          
                            Verified
                          </span> :

                        <span className="font-sans text-[11px] text-muted-warm">
                            Verification pending
                          </span>
                        }
                      </div>
                      <p className="mt-1 font-sans text-xs text-muted-warm">
                        {c.relation}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
                        <span className="inline-flex items-center gap-2 font-sans text-[13px] text-navy-body">
                          <PhoneIcon
                            className="h-4 w-4 text-navy-700"
                            strokeWidth={1.5}
                            aria-hidden="true" />
                          
                          {c.phone}
                        </span>
                        <span className="inline-flex items-center gap-2 font-sans text-[13px] text-navy-body">
                          <MailIcon
                            className="h-4 w-4 text-navy-700"
                            strokeWidth={1.5}
                            aria-hidden="true" />
                          
                          {c.email}
                        </span>
                      </div>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {c.channels.map((ch) =>
                        <span
                          key={ch}
                          className="rounded-full border border-hairline bg-cream-alt px-2.5 py-1 text-[10px] font-semibold uppercase tracking-micro text-muted-warm">
                          
                            {ch}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="flex shrink-0 gap-2">
                    <Button variant="outline" size="sm">
                      Edit
                    </Button>
                    <Button variant="quiet" size="sm">
                      Remove
                    </Button>
                  </div>
                </div>
              </Card>
            </li>);

        })}
      </ul>
    </>);

}