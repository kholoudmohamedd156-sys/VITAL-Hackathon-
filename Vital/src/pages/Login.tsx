import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthShell } from '../components/layout/AuthShell';
import { Button } from '../components/ui/Button';
import { Field, inputClass } from '../components/ui/Field';

export function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('ananya.rao@gmail.com');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email || password.length < 6) {
      setError('Enter your email and a password of at least 6 characters.');
      return;
    }
    setError('');
    setBusy(true);
    window.setTimeout(() => navigate('/'), 500);
  }

  return (
    <AuthShell
      title="Welcome back"
      subtitle="Sign in to monitor Bathroom 1 at Sunrise Residency, Flat 402."
      footer={
      <>
          New household?{' '}
          <Link
          to="/signup"
          className="font-semibold text-navy-ink underline decoration-navy-900/30 underline-offset-4 hover:decoration-navy-900">
          
            Create an account
          </Link>
        </>
      }>
      
      <form onSubmit={onSubmit} className="space-y-5" noValidate>
        <Field label="Email address" htmlFor="login-email">
          <input
            id="login-email"
            type="email"
            autoComplete="email"
            className={inputClass}
            value={email}
            onChange={(e) => setEmail(e.target.value)} />
          
        </Field>

        <Field label="Password" htmlFor="login-password">
          <input
            id="login-password"
            type="password"
            autoComplete="current-password"
            placeholder="••••••••"
            className={inputClass}
            value={password}
            onChange={(e) => setPassword(e.target.value)} />
          
        </Field>

        {error ?
        <p
          role="alert"
          className="rounded-lg border px-3 py-2 font-sans text-xs"
          style={{
            borderColor: '#C0453A66',
            backgroundColor: '#C0453A14',
            color: '#8E2A22'
          }}>
          
            {error}
          </p> :
        null}

        <Button type="submit" className="w-full" disabled={busy}>
          {busy ? 'Signing in…' : 'Sign in'}
        </Button>

        <div className="text-center">
          <Link
            to="/forgot-password"
            className="font-sans text-xs font-semibold text-navy-ink underline decoration-navy-900/30 underline-offset-4 hover:decoration-navy-900">
            
            Forgot your password?
          </Link>
        </div>
      </form>
    </AuthShell>);

}