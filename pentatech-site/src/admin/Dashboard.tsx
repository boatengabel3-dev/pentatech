import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useContent } from '../context/Content';
import { SCHEMAS } from '../lib/schemas';
import { hasSupabase, importSeed, listSubmissions, resetLocal } from '../lib/store';
import { errMsg, useToast } from './ui';

export default function Dashboard() {
  const { all, usingSeed, refresh } = useContent();
  const toast = useToast();
  const [unread, setUnread] = useState(0);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    listSubmissions()
      .then((s) => setUnread(s.filter((x) => x.status === 'new').length))
      .catch(() => setUnread(0));
  }, []);

  const count = (k: string) => all.filter((i) => i.collection === k).length;
  const main = ['projects', 'innovation', 'achievements', 'events', 'team', 'partners'];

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

  return (
    <>
      <h1>Dashboard</h1>
      <p className="adm__sub">Everything on the public website can be edited from here. Changes go live immediately.</p>

      {!hasSupabase ? (
        <div className="demo-note">
          <strong>Demo mode.</strong> Supabase is not connected, so edits are saved only in this browser. Follow the README to connect Supabase so changes are shared with every visitor.
          <div style={{ marginTop: '.6rem' }}>
            <button
              className="abtn abtn--sm"
              onClick={() => {
                if (window.confirm('Reset all demo content, uploads and messages in this browser?')) {
                  resetLocal();
                  window.location.reload();
                }
              }}
            >
              Reset demo data
            </button>
          </div>
        </div>
      ) : null}

      {hasSupabase && usingSeed ? (
        <div className="demo-note">
          <strong>Your database is empty.</strong> The website is showing built-in starter content. Import it so you can edit it.
          <div style={{ marginTop: '.6rem' }}>
            <button className="abtn abtn--gold abtn--sm" disabled={busy} onClick={doImport}>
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
        <Link to="/" target="_blank" className="acard astat">
          <strong>View website ↗</strong>
          <p className="muted" style={{ marginTop: '.4rem' }}>
            Open the live site in a new tab.
          </p>
        </Link>
      </div>
    </>
  );
}
