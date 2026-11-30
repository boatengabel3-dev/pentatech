import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { Link, NavLink, Navigate, Route, Routes } from 'react-router-dom';
import { useAuth } from '../context/Auth';
import { useContent } from '../context/Content';
import { SCHEMAS } from '../lib/schemas';
import { hasSupabase, isLocalHost, listSubmissions } from '../lib/store';
import Collection from './Collection';
import Copy from './Copy';
import Dashboard from './Dashboard';
import Inbox from './Inbox';
import Media from './Media';
import { ConfirmProvider, ToastProvider } from './ui';
import './admin.css';

function Login() {
  const { signIn, signInDemo, enterLocalAdmin } = useAuth();
  const { schemaError } = useContent();
  const local = isLocalHost();
  const [useDemo, setUseDemo] = useState(!hasSupabase);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const err = useDemo ? await signInDemo(password) : await signIn(email, password);
      if (err) setError(err);
    } catch (ex) {
      setError(ex instanceof Error ? ex.message : 'Unable to sign in.');
    } finally {
      setBusy(false);
    }
  }

  async function enterLocalDirectly() {
    setBusy(true);
    setError(null);
    try {
      const err = await enterLocalAdmin();
      if (err) setError(err);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="adm login">
      <form className="acard login__box aform" onSubmit={onSubmit}>
        <div className="adm__brand">
          <img src="/pentatech-emblem.png" alt="PentaTech emblem" />
          <span className="adm__brand-bar" aria-hidden="true" />
          <strong className="mono">PentaTech Local Admin</strong>
        </div>

        {hasSupabase && schemaError ? (
          <div className="err-note">
            <strong>Supabase setup incomplete:</strong> {schemaError}. Run <code>supabase/schema.sql</code> in Supabase SQL
            Editor, create a user in Authentication, and add your email to <code>public.admins</code>.
          </div>
        ) : null}

        {useDemo ? (
          <div className="demo-note">
            <strong>Local Host Admin:</strong>{' '}
            {local ? (
              <>
                Running on <code>{window.location.origin}/admin</code>. Click below to open your local dashboard immediately.
              </>
            ) : (
              <>
                Open locally at <code>http://localhost:3000/admin</code> (auto-unlocked on localhost), or sign in here with
                passcode <code>admin</code>.
              </>
            )}
          </div>
        ) : (
          <div className="demo-note">
            Sign in with a Supabase Auth user whose email is registered in <code>public.admins</code>.
          </div>
        )}

        {!useDemo ? (
          <div>
            <label className="lbl" htmlFor="adm-email">
              Email
            </label>
            <input
              id="adm-email"
              type="email"
              autoComplete="username"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
        ) : null}

        {(!local || !useDemo) && (
          <div>
            <label className="lbl" htmlFor="adm-pass">
              {useDemo ? 'Local Passcode' : 'Password'}
            </label>
            <input
              id="adm-pass"
              type="password"
              autoComplete="current-password"
              required
              placeholder={useDemo ? 'admin' : ''}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
        )}

        {error ? <div className="err-note">{error}</div> : null}

        {local && useDemo ? (
          <button
            className="abtn abtn--gold"
            disabled={busy}
            type="button"
            onClick={() => void enterLocalDirectly()}
          >
            {busy ? 'Opening…' : 'Open Local Admin'}
          </button>
        ) : (
          <button className="abtn abtn--gold" disabled={busy} type="submit">
            {busy ? 'Signing in…' : useDemo ? 'Enter Local Admin' : 'Sign in'}
          </button>
        )}

        {hasSupabase ? (
          <button
            type="button"
            className="abtn"
            onClick={() => {
              setUseDemo((v) => !v);
              setError(null);
              setPassword('');
            }}
          >
            {useDemo ? 'Use Supabase Email Sign-In' : 'Use Local Host Mode'}
          </button>
        ) : null}

        <Link to="/" className="muted" style={{ textAlign: 'center' }}>
          ← Back to website
        </Link>
      </form>
    </div>
  );
}

function Shell() {
  const { session, signOut } = useAuth();
  const { refresh } = useContent();
  const [unread, setUnread] = useState(0);

  const loadUnread = useCallback(() => {
    listSubmissions()
      .then((s) => setUnread(s.filter((x) => x.status === 'new').length))
      .catch(() => setUnread(0));
  }, []);

  // Refresh content as admin so unpublished drafts load, and keep inbox badge synchronized
  useEffect(() => {
    void refresh();
    loadUnread();
    const onInboxUpdate = () => loadUnread();
    window.addEventListener('pt-inbox-updated', onInboxUpdate);
    return () => window.removeEventListener('pt-inbox-updated', onInboxUpdate);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loadUnread]);

  const content = SCHEMAS.filter((s) =>
    ['projects', 'innovation', 'achievements', 'events', 'team', 'members', 'partners'].includes(s.key),
  );
  const pages = SCHEMAS.filter(
    (s) => !['projects', 'innovation', 'achievements', 'events', 'team', 'members', 'partners'].includes(s.key),
  );

  return (
    <div className="adm adm__shell">
      <aside className="adm__side">
        <div className="adm__brand">
          <img src="/pentatech-emblem.png" alt="PentaTech emblem" />
          <span className="adm__brand-bar" aria-hidden="true" />
          <strong className="mono">PentaTech Admin</strong>
        </div>
        <nav className="adm__nav" aria-label="Admin">
          <NavLink to="/admin" end>
            Dashboard
          </NavLink>
          <NavLink to="/admin/inbox">
            Inbox {unread ? <span className="pill">{unread}</span> : null}
          </NavLink>
          <span className="grp mono">Content</span>
          {content.map((s) => (
            <NavLink key={s.key} to={`/admin/c/${s.key}`}>
              {s.label}
            </NavLink>
          ))}
          <span className="grp mono">Site</span>
          <NavLink to="/admin/copy">Site text & images</NavLink>
          <NavLink to="/admin/media">Media library</NavLink>
          <span className="grp mono">Page sections</span>
          {pages.map((s) => (
            <NavLink key={s.key} to={`/admin/c/${s.key}`}>
              {s.label}
            </NavLink>
          ))}
          <span className="grp mono">{session?.email}</span>
          <Link to="/">← View website</Link>
          <button type="button" onClick={() => void signOut()}>
            Sign out
          </button>
        </nav>
      </aside>
      <main className="adm__main">
        <Routes>
          <Route index element={<Dashboard />} />
          <Route path="inbox" element={<Inbox />} />
          <Route path="copy" element={<Copy />} />
          <Route path="media" element={<Media />} />
          <Route path="c/:key" element={<Collection />} />
          <Route path="*" element={<Navigate to="/admin" replace />} />
        </Routes>
      </main>
    </div>
  );
}

function Unauthorized() {
  return (
    <div className="adm login" role="alert" aria-live="assertive">
      <div className="acard login__box aform">
        <div className="adm__brand">
          <img src="/pentatech-emblem.png" alt="PentaTech emblem" />
          <span className="adm__brand-bar" aria-hidden="true" />
          <strong className="mono">403 · Unauthorized</strong>
        </div>
        <h1 style={{ fontSize: '1.6rem', margin: 0 }}>Unauthorized</h1>
        <div className="err-note">
          This admin interface is restricted to <code>localhost</code> and the local development workspace, and cannot be
          accessed from external or shared public URLs.
        </div>
        <Link to="/" className="abtn abtn--gold" style={{ textAlign: 'center', justifyContent: 'center' }}>
          ← Back to website
        </Link>
      </div>
    </div>
  );
}

export default function AdminApp() {
  const { ready, session } = useAuth();
  if (!isLocalHost()) return <Unauthorized />;
  if (!ready) return <div className="adm login muted">Loading…</div>;
  return (
    <ToastProvider>
      <ConfirmProvider>{session ? <Shell /> : <Login />}</ConfirmProvider>
    </ToastProvider>
  );
}
