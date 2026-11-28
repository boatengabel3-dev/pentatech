import { useCallback, useEffect, useState } from 'react';
import { listSubmissions, removeSubmission, setSubmissionStatus } from '../lib/store';
import type { Submission } from '../lib/types';
import { errMsg, useConfirm, useToast } from './ui';

const LABELS: Record<string, string> = {
  fullName: 'Name',
  name: 'Name',
  email: 'Email',
  phone: 'Phone',
  location: 'Location',
  track: 'Track',
  experience: 'Experience',
  portfolio: 'Portfolio',
  github: 'GitHub',
  motivation: 'Motivation',
  subject: 'Subject',
  message: 'Message',
};

export default function InboxPage() {
  const toast = useToast();
  const confirm = useConfirm();
  const [rows, setRows] = useState<Submission[] | null>(null);
  const [tab, setTab] = useState<'all' | 'contact' | 'application'>('all');

  const load = useCallback(async () => {
    try {
      setRows(await listSubmissions());
    } catch (e) {
      toast.err(errMsg(e));
      setRows([]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const shown = (rows ?? []).filter((r) => tab === 'all' || r.kind === tab);

  async function act(fn: () => Promise<void>, ok?: string) {
    try {
      await fn();
      await load();
      window.dispatchEvent(new Event('pt-inbox-updated'));
      if (ok) toast.ok(ok);
    } catch (e) {
      toast.err(errMsg(e));
    }
  }

  async function handleDelete(id: string) {
    const ok = await confirm({
      title: 'Delete entry',
      message: 'Delete this entry permanently? This cannot be undone.',
      confirmLabel: 'Delete',
      danger: true,
    });
    if (ok) {
      await act(() => removeSubmission(id), 'Deleted.');
    }
  }

  return (
    <>
      <h1>Inbox</h1>
      <p className="adm__sub">Contact messages and membership applications sent through the website.</p>
      <div className="tabs">
        {(['all', 'contact', 'application'] as const).map((t) => (
          <button type="button" key={t} className={tab === t ? 'on' : ''} onClick={() => setTab(t)}>
            {t === 'all' ? 'All' : t === 'contact' ? 'Messages' : 'Applications'}
          </button>
        ))}
      </div>
      {rows === null ? <p className="muted">Loading…</p> : null}
      {rows && shown.length === 0 ? (
        <div className="acard" style={{ padding: '2rem', textAlign: 'center' }}>
          <p className="muted">Nothing here yet.</p>
        </div>
      ) : null}
      <div className="alist">
        {shown.map((r) => {
          const d = r.data as Record<string, string>;
          const who = d.fullName || d.name || d.email || 'Unknown';
          return (
            <div key={r.id} className="acard msg">
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  gap: '1rem',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                }}
              >
                <div>
                  <strong>{who}</strong>{' '}
                  <span className="muted">
                    · {r.kind === 'application' ? 'Application' : 'Message'} ·{' '}
                    {new Date(r.created_at).toLocaleString()}
                  </span>{' '}
                  {r.status === 'new' ? <span className="tag-new">new</span> : <span className="muted">· {r.status}</span>}
                </div>
                <div className="arow__actions">
                  {d.email ? (
                    <a
                      className="abtn abtn--sm"
                      href={`mailto:${d.email}?subject=${encodeURIComponent('Re: ' + (d.subject || 'Team Pentatech'))}`}
                    >
                      Reply
                    </a>
                  ) : null}
                  {r.status === 'new' ? (
                    <button
                      type="button"
                      className="abtn abtn--sm"
                      onClick={() => void act(() => setSubmissionStatus(r.id, 'read'), 'Marked as read.')}
                    >
                      Mark read
                    </button>
                  ) : null}
                  {r.kind === 'application' && r.status !== 'accepted' ? (
                    <button
                      type="button"
                      className="abtn abtn--sm"
                      onClick={() => void act(() => setSubmissionStatus(r.id, 'accepted'), 'Marked accepted.')}
                    >
                      Accept
                    </button>
                  ) : null}
                  {r.kind === 'application' && r.status !== 'declined' ? (
                    <button
                      type="button"
                      className="abtn abtn--sm"
                      onClick={() => void act(() => setSubmissionStatus(r.id, 'declined'), 'Marked declined.')}
                    >
                      Decline
                    </button>
                  ) : null}
                  <button
                    type="button"
                    className="abtn abtn--sm abtn--danger"
                    onClick={() => void handleDelete(r.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
              <dl>
                {Object.entries(d)
                  .filter(([, v]) => String(v).trim())
                  .map(([k, v]) => (
                    <div key={k} style={{ display: 'contents' }}>
                      <dt>{LABELS[k] ?? k}</dt>
                      <dd>{String(v)}</dd>
                    </div>
                  ))}
              </dl>
            </div>
          );
        })}
      </div>
    </>
  );
}
