import { useState, type FormEvent, type ReactNode } from 'react';
import { submit } from '../lib/store';
import { Arrow } from './ui';

export function Field({
  label,
  name,
  type = 'text',
  required,
  placeholder,
  value,
  onChange,
  children,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
  value: string;
  onChange: (v: string) => void;
  children?: ReactNode;
}) {
  return (
    <div className="field">
      <label htmlFor={name} className="mono">
        {label}
        {required ? ' *' : ''}
      </label>
      {type === 'textarea' ? (
        <textarea id={name} name={name} required={required} placeholder={placeholder} value={value} onChange={(e) => onChange(e.target.value)} />
      ) : type === 'select' ? (
        <select id={name} name={name} required={required} value={value} onChange={(e) => onChange(e.target.value)}>
          {children}
        </select>
      ) : (
        <input id={name} name={name} type={type} required={required} placeholder={placeholder} value={value} onChange={(e) => onChange(e.target.value)} />
      )}
    </div>
  );
}

/** Generic submit-to-inbox form with spam honeypot and a short client-side cooldown. */
export function InboxForm({
  kind,
  initial,
  successMessage,
  submitLabel,
  render,
}: {
  kind: 'contact' | 'application';
  initial: Record<string, string>;
  successMessage: string;
  submitLabel: string;
  render: (v: Record<string, string>, set: (k: string, val: string) => void) => ReactNode;
}) {
  const [values, setValues] = useState<Record<string, string>>(initial);
  const [trap, setTrap] = useState('');
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const set = (k: string, v: string) => setValues((s) => ({ ...s, [k]: v }));

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (trap) return; // bot
    const key = `pt_last_${kind}`;
    try {
      const last = Number(sessionStorage.getItem(key) || 0);
      if (Date.now() - last < 15_000) {
        setError('Please wait a few seconds before sending again.');
        return;
      }
    } catch {
      /* storage unavailable */
    }
    setBusy(true);
    setError(null);
    try {
      await submit(kind, values);
      try {
        sessionStorage.setItem(key, String(Date.now()));
      } catch {
        /* ignore */
      }
      setDone(true);
      setValues(initial);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setBusy(false);
    }
  }

  if (done) {
    return (
      <div className="notice notice--ok" role="status">
        <p>{successMessage}</p>
        <button className="link-arrow" style={{ marginTop: '1rem', color: 'var(--fg)' }} onClick={() => setDone(false)}>
          Send another
        </button>
      </div>
    );
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      {render(values, set)}
      <input className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" name="website" value={trap} onChange={(e) => setTrap(e.target.value)} />
      {error ? (
        <div className="notice notice--err" role="alert">
          {error}
        </div>
      ) : null}
      <div>
        <button className="btn btn--gold" type="submit" disabled={busy}>
          {busy ? 'Sending…' : submitLabel} <Arrow />
        </button>
      </div>
    </form>
  );
}
