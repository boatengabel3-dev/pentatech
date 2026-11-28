import { useState, type FormEvent } from 'react';
import { Navigate, useParams } from 'react-router-dom';
import { useContent } from '../context/Content';
import { schemaFor } from '../lib/schemas';
import { importSeed, removeItem, saveItem, savePositions } from '../lib/store';
import type { CollectionSchema, Data, Field, Item } from '../lib/types';
import { ImageField, Modal, errMsg, useConfirm, useToast } from './ui';

function FieldInput({ f, value, onChange }: { f: Field; value: unknown; onChange: (v: unknown) => void }) {
  const str = typeof value === 'string' ? value : '';
  switch (f.type) {
    case 'textarea':
      return <textarea value={str} onChange={(e) => onChange(e.target.value)} />;
    case 'image':
      return <ImageField value={str} onChange={onChange} />;
    case 'bool':
      return (
        <label className="chk">
          <input type="checkbox" checked={Boolean(value)} onChange={(e) => onChange(e.target.checked)} />
          <span>{Boolean(value) ? 'Yes' : 'No'}</span>
        </label>
      );
    case 'select':
      return (
        <select value={str} onChange={(e) => onChange(e.target.value)}>
          <option value="">—</option>
          {(f.options ?? []).map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      );
    case 'url':
      return <input type="url" value={str} onChange={(e) => onChange(e.target.value)} placeholder="https://" />;
    default:
      return <input type="text" value={str} onChange={(e) => onChange(e.target.value)} />;
  }
}

/** Tags are stored as arrays, but typing "a, " must not eat the trailing comma. Keep raw text while editing. */
function TagsInput({ value, onChange }: { value: unknown; onChange: (v: string[]) => void }) {
  const [raw, setRaw] = useState(Array.isArray(value) ? (value as string[]).join(', ') : '');
  return (
    <input
      type="text"
      value={raw}
      placeholder="one, two, three"
      onChange={(e) => {
        setRaw(e.target.value);
        onChange(
          e.target.value
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean),
        );
      }}
    />
  );
}

function Editor({
  schema,
  item,
  onClose,
  onSaved,
}: {
  schema: CollectionSchema;
  item: Item;
  onClose: () => void;
  onSaved: () => Promise<void>;
}) {
  const toast = useToast();
  const [data, setData] = useState<Data>(item.data);
  const [published, setPublished] = useState(item.published);
  const [busy, setBusy] = useState(false);
  const isNew = !item.id;

  async function save(e?: FormEvent) {
    e?.preventDefault();
    const missing = schema.fields.find((f) => f.required && !String(data[f.key] ?? '').trim());
    if (missing) {
      toast.err(`"${missing.label}" is required.`);
      return;
    }
    setBusy(true);
    try {
      await saveItem({ ...item, data, published });
      await onSaved();
      toast.ok(isNew ? 'Added.' : 'Saved.');
      onClose();
    } catch (err) {
      toast.err(errMsg(err));
    } finally {
      setBusy(false);
    }
  }

  return (
    <Modal title={`${isNew ? 'Add' : 'Edit'} ${schema.singular}`} onClose={onClose}>
      <form className="aform" onSubmit={(e) => void save(e)}>
        {schema.fields.map((f) => (
          <div key={f.key}>
            <label className="lbl">
              {f.label}
              {f.required ? ' *' : ''}
            </label>
            {f.type === 'tags' ? (
              <TagsInput value={data[f.key]} onChange={(v) => setData((d) => ({ ...d, [f.key]: v }))} />
            ) : (
              <FieldInput f={f} value={data[f.key]} onChange={(v) => setData((d) => ({ ...d, [f.key]: v }))} />
            )}
            {f.hint ? <div className="hint">{f.hint}</div> : null}
          </div>
        ))}
        <label className="chk">
          <input type="checkbox" checked={published} onChange={(e) => setPublished(e.target.checked)} />
          <span>Published (visible on the website)</span>
        </label>
        <div style={{ display: 'flex', gap: '.6rem', justifyContent: 'flex-end' }}>
          <button type="button" className="abtn" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="abtn abtn--gold" disabled={busy}>
            {busy ? 'Saving…' : 'Save'}
          </button>
        </div>
      </form>
    </Modal>
  );
}

export default function CollectionPage() {
  const { key = '' } = useParams();
  const schema = schemaFor(key);
  const { all, refresh, usingSeed, schemaError } = useContent();
  const toast = useToast();
  const confirm = useConfirm();
  const [editing, setEditing] = useState<Item | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);

  if (!schema) return <Navigate to="/admin" replace />;

  if (schemaError) {
    return (
      <>
        <h1>{schema.label}</h1>
        <div className="err-note">
          <strong>Supabase database setup needed:</strong> {schemaError}. Run the updated <code>supabase/schema.sql</code>{' '}
          script in your Supabase SQL Editor, then refresh this page.
        </div>
      </>
    );
  }

  if (usingSeed) {
    return (
      <>
        <h1>{schema.label}</h1>
        <div className="demo-note">
          <strong>Your database is empty.</strong> The website is showing built-in starter content. Import it first so you
          can edit it here.
          <div style={{ marginTop: '.6rem' }}>
            <button
              type="button"
              className="abtn abtn--gold abtn--sm"
              onClick={async () => {
                try {
                  const n = await importSeed();
                  await refresh();
                  toast.ok(`Imported ${n} items.`);
                } catch (e) {
                  toast.err(errMsg(e));
                }
              }}
            >
              Import starter content
            </button>
          </div>
        </div>
      </>
    );
  }

  const rows = all.filter((i) => i.collection === schema.key).sort((a, b) => a.position - b.position);

  async function run(id: string, fn: () => Promise<void>, okMsg?: string) {
    setBusyId(id);
    try {
      await fn();
      await refresh();
      if (okMsg) toast.ok(okMsg);
    } catch (e) {
      toast.err(errMsg(e));
    } finally {
      setBusyId(null);
    }
  }

  const add = () =>
    setEditing({
      id: '',
      collection: schema.key,
      data: {},
      position: rows.length ? Math.max(...rows.map((r) => r.position)) + 1 : 0,
      published: true,
    });

  const move = (i: number, dir: -1 | 1) => {
    const j = i + dir;
    if (j < 0 || j >= rows.length) return;
    const next = rows.map((r, idx) => ({ ...r, position: idx }));
    const tmp = next[i];
    next[i] = { ...next[j], position: i };
    next[j] = { ...tmp, position: j };
    void run(rows[i].id, () => savePositions(next));
  };

  async function handleDelete(r: Item) {
    const title = String(r.data[schema!.titleKey] || 'this item');
    const ok = await confirm({
      title: `Delete ${schema!.singular}`,
      message: `Delete "${title}"? This cannot be undone.`,
      confirmLabel: 'Delete',
      danger: true,
    });
    if (ok) {
      await run(r.id, () => removeItem(r.id), 'Deleted.');
    }
  }

  return (
    <>
      <div className="adm__bar">
        <div>
          <h1>{schema.label}</h1>
          <p className="adm__sub" style={{ marginBottom: 0 }}>
            {schema.description}
          </p>
        </div>
        <button type="button" className="abtn abtn--gold" onClick={add}>
          + Add {schema.singular}
        </button>
      </div>

      {rows.length === 0 ? (
        <div className="acard" style={{ padding: '2rem', textAlign: 'center' }}>
          <p className="muted">Nothing here yet.</p>
        </div>
      ) : (
        <div className="alist">
          {rows.map((r, i) => {
            const img = schema.imageKey ? (r.data[schema.imageKey] as string) : '';
            return (
              <div key={r.id} className={`acard arow ${r.published ? '' : 'off'}`}>
                <div style={{ display: 'grid', gap: 2 }}>
                  <button
                    type="button"
                    className="abtn abtn--sm"
                    aria-label="Move up"
                    disabled={i === 0 || busyId === r.id}
                    onClick={() => move(i, -1)}
                  >
                    ↑
                  </button>
                  <button
                    type="button"
                    className="abtn abtn--sm"
                    aria-label="Move down"
                    disabled={i === rows.length - 1 || busyId === r.id}
                    onClick={() => move(i, 1)}
                  >
                    ↓
                  </button>
                </div>
                <div className="arow__thumb">{img ? <img src={img} alt="" /> : schema.imageKey ? 'no img' : String(i + 1)}</div>
                <div style={{ minWidth: 0 }}>
                  <div className="arow__t">
                    {String(r.data[schema.titleKey] || '(untitled)')}
                    {r.published ? null : <span className="draft">hidden</span>}
                  </div>
                  {schema.subtitleKey ? <div className="arow__s">{String(r.data[schema.subtitleKey] ?? '')}</div> : null}
                </div>
                <div className="arow__actions">
                  <button type="button" className="abtn abtn--sm" onClick={() => setEditing(r)}>
                    Edit
                  </button>
                  <button
                    type="button"
                    className="abtn abtn--sm"
                    disabled={busyId === r.id}
                    onClick={() =>
                      void run(
                        r.id,
                        () => saveItem({ ...r, published: !r.published }).then(() => undefined),
                        r.published ? 'Hidden from site.' : 'Now visible.',
                      )
                    }
                  >
                    {r.published ? 'Hide' : 'Show'}
                  </button>
                  <button
                    type="button"
                    className="abtn abtn--sm abtn--danger"
                    disabled={busyId === r.id}
                    onClick={() => void handleDelete(r)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {editing ? <Editor key={editing.id || 'new'} schema={schema} item={editing} onClose={() => setEditing(null)} onSaved={refresh} /> : null}
    </>
  );
}
