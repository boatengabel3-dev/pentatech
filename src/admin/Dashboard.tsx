import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/Auth';
import { useContent } from '../context/Content';
import { SCHEMAS } from '../lib/schemas';
import { hasSupabase, importSeed, listSubmissions, resetLocal, syncToProjectFiles } from '../lib/store';
import { errMsg, useConfirm, useToast } from './ui';

export default function Dashboard() {
  const { session, enterLocalAdmin, signOut } = useAuth();
  const { all, usingSeed, schemaError, refresh } = useContent();
  const toast = useToast();
  const confirm = useConfirm();
  const [unread, setUnread] = useState(0);
  const [busy, setBusy] = useState(false);
  const [syncing, setSyncing] = useState(false);

  useEffect(() => {
    const loadUnread = () =>
      listSubmissions()
        .then((s) => setUnread(s.filter((x) => x.status === 'new').length))
        .catch(() => setUnread(0));
    void loadUnread();
    window.addEventListener('pt-inbox-updated', loadUnread);
    return () => window.removeEventListener('pt-inbox-updated', loadUnread);
  }, []);

  const count = (k: string) => all.filter((i) => i.collection === k).length;
  const main = ['projects', 'innovation', 'achievements', 'events', 'team', 'members', 'partners'];

  async function doImport() {
    setBusy(true);
    try {
      const n = await importSeed();
      await refresh();
      toast.ok(`Imported ${n} items.`);
    } catch (e) {
      toast.err(errMsg(e));
    } finally {
      setBusy(false);
    }
  }

  async function handleSyncFiles() {
    setSyncing(true);
    try {
      const res = await syncToProjectFiles();
      await refresh();
      toast.ok(
        res.savedImages > 0
          ? `Saved edits and ${res.savedImages} uploaded image(s) to your VS Code project files.`
          : 'Saved all edits to src/lib/published.json in your VS Code project.',
      );
    } catch (e) {
      toast.err(errMsg(e));
    } finally {
      setSyncing(false);
    }
  }

  async function handleResetDemo() {
    const ok = await confirm({
      title: 'Reset local data',
      message: 'Reset all local edits, uploads and messages in this browser back to your project defaults?',
      confirmLabel: 'Reset local data',
      danger: true,
    });
    if (!ok) return;
    resetLocal();
    await refresh();
    window.dispatchEvent(new Event('pt-inbox-updated'));
    toast.ok('Local browser data reset to project defaults.');
  }

  const isLocalDemo = !hasSupabase || Boolean(session?.isDemo);

  return (
    <>
      <h1>Dashboard</h1>
      <p className="adm__sub">Everything on the public website can be edited from here. Changes go live immediately.</p>

      {isLocalDemo ? (
        <div className="demo-note">
          <strong>Local Browser Mode active.</strong> Edits stay in your browser at{' '}
          <code>http://localhost:3000/admin</code> until you click <strong>Save to Project Files</strong>, which writes
          them into <code>src/lib/published.json</code> and <code>public/uploads/</code> so you can commit and push to
          GitHub/Vercel.
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '.55rem', marginTop: '.7rem' }}>
            <button
              type="button"
              className="abtn abtn--gold abtn--sm"
              disabled={syncing}
              onClick={() => void handleSyncFiles()}
            >
              {syncing ? 'Saving to files…' : 'Save to Project Files'}
            </button>
            <button type="button" className="abtn abtn--sm" onClick={() => void handleResetDemo()}>
              Reset local data
            </button>
            {hasSupabase ? (
              <button type="button" className="abtn abtn--sm" onClick={() => void signOut()}>
                Switch to Supabase Live Mode
              </button>
            ) : null}
          </div>
        </div>
      ) : (
        <div className="demo-note">
          <strong>Supabase Live Mode active.</strong> Edits made here on <code>localhost</code> save straight to your live
          database and appear on your Vercel website immediately, while <code>/admin</code> remains blocked on Vercel.
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '.55rem', marginTop: '.7rem' }}>
            <button
              type="button"
              className="abtn abtn--sm"
              onClick={() => void enterLocalAdmin().then(() => refresh())}
            >
              Switch to Local Browser Mode
            </button>
          </div>
        </div>
      )}

      {hasSupabase && !session?.isDemo && schemaError ? (
        <div className="err-note" style={{ marginBottom: '1.2rem' }}>
          <strong>Supabase database setup needed:</strong> {schemaError}. Run the updated <code>supabase/schema.sql</code>{' '}
          script (including role <code>GRANT</code> statements and <code>notify pgrst, &apos;reload schema&apos;</code>)
          in your Supabase SQL Editor, then refresh this page.
        </div>
      ) : null}

      {hasSupabase && !session?.isDemo && !schemaError && usingSeed ? (
        <div className="demo-note">
          <strong>Your database is empty.</strong> The website is showing built-in starter content. Import it so you can
          edit it.
          <div style={{ marginTop: '.6rem' }}>
            <button type="button" className="abtn abtn--gold abtn--sm" disabled={busy} onClick={() => void doImport()}>
              {busy ? 'Importing…' : 'Import starter content'}
            </button>
          </div>
        </div>
      ) : null}

      <div className="agrid" style={{ marginBottom: '2rem' }}>
        <Link to="/admin/inbox" className="acard astat">
          <b>{unread}</b>
          <span className="muted">New messages & applications</span>
        </Link>
        {main.map((k) => {
          const s = SCHEMAS.find((x) => x.key === k)!;
          return (
            <Link key={k} to={`/admin/c/${k}`} className="acard astat">
              <b>{count(k)}</b>
              <span className="muted">{s.label}</span>
            </Link>
          );
        })}
      </div>

      <div className="agrid">
        <Link to="/admin/copy" className="acard astat">
          <strong>Site text & images</strong>
          <p className="muted" style={{ marginTop: '.4rem' }}>
            Headlines, paragraphs, hero image, contact details, social links.
          </p>
        </Link>
        <Link to="/admin/media" className="acard astat">
          <strong>Media library</strong>
          <p className="muted" style={{ marginTop: '.4rem' }}>
            Upload and manage images.
          </p>
        </Link>
        <Link to="/" className="acard astat">
          <strong>View website</strong>
          <p className="muted" style={{ marginTop: '.4rem' }}>
            Return to the public site to preview live updates.
          </p>
        </Link>
      </div>
    </>
  );
}
