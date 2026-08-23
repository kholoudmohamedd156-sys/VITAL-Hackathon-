import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MailCheckIcon } from 'lucide-react';
import { AuthShell } from '../components/layout/AuthShell';
import { Button } from '../components/ui/Button';
import { Field, inputClass } from '../components/ui/Field';

export function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  return (
    <AuthShell
      title={sent ? 'Check your inbox' : 'Reset your password'}
      subtitle={
      sent ?
      `We sent a recovery link to ${email}. It expires in 30 minutes.` :
      'We will email a recovery link to the address on your Vital account.'
      }
      footer={
      <Link
        to="/login"
        className="font-semibold text-navy-ink underline decoration-navy-900/30 underline-offset-4 hover:decoration-navy-900">
        
          Back to sign in
        </Link>
      }>
      
      {sent ?
      <div className="flex items-start gap-3 rounded-lg border border-hairline bg-cream-alt p-4">
          <MailCheckIcon
          className="mt-0.5 h-5 w-5 shrink-0 text-status-safe"
          strokeWidth={1.5}
          aria-hidden="true" />
        
          <p className="font-sans text-xs leading-relaxed text-navy-body">
            No email after a few minutes? Check spam, or ask your primary
            emergency contact to re-invite you from their account.
          </p>
        </div> :

      <form
        className="space-y-5"
        onSubmit={(e) => {
          e.preventDefault();
          if (email) setSent(true);
        }}>
        
          <Field label="Email address" htmlFor="reset-email">
            <input
            id="reset-email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@example.com"
            className={inputClass}
            value={email}
            onChange={(e) => setEmail(e.target.value)} />
          
          </Field>
          <Button type="submit" className="w-full">
            Send recovery link
          </Button>
        </form>
      }
    </AuthShell>);

}