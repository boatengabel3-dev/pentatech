import { useCallback, useEffect, useState } from 'react';
import { BUILTIN_IMAGES, listMedia, removeMedia } from '../lib/store';
import type { MediaFile } from '../lib/types';
import { Uploader, errMsg, useConfirm, useToast } from './ui';

const kb = (n?: number) => (n ? (n > 1_000_000 ? `${(n / 1_000_000).toFixed(1)} MB` : `${Math.round(n / 1000)} KB`) : '');

export default function MediaPage() {
  const toast = useToast();
  const confirm = useConfirm();
  const [files, setFiles] = useState<MediaFile[] | null>(null);

  const load = useCallback(async () => {
    try {
      setFiles(await listMedia());
    } catch (e) {
      toast.err(errMsg(e));
      setFiles([]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  async function copy(url: string) {
    try {
      await navigator.clipboard.writeText(url);
      toast.ok('Link copied.');
    } catch {
      toast.err('Could not copy automatically. Select and copy the link manually.');
    }
  }

  async function handleDelete(path: string) {
    const ok = await confirm({
      title: 'Delete image',
      message: 'Delete this image? Pages still using it will show a blank space.',
      confirmLabel: 'Delete',
      danger: true,
    });
    if (!ok) return;
    try {
      await removeMedia(path);
      await load();
      toast.ok('Deleted.');
    } catch (e) {
      toast.err(errMsg(e));
    }
  }

  return (
    <>
      <h1>Media library</h1>
      <p className="adm__sub">
        Upload images once, then pick them from any image field. Large photos are resized automatically.
      </p>
      <Uploader multiple onDone={() => void load()} />

      <h3 className="mono muted" style={{ margin: '1.8rem 0 .8rem' }}>
        Your uploads
      </h3>
      {files === null ? <p className="muted">Loading…</p> : null}
      {files && files.length === 0 ? <p className="muted">Nothing uploaded yet.</p> : null}
      <div className="mgrid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(11rem, 1fr))' }}>
        {(files ?? []).map((f) => (
          <div key={f.path} className="mitem" style={{ cursor: 'default' }}>
            <img src={f.url} alt="" loading="lazy" />
            <span>
              {f.name} {kb(f.size)}
            </span>
            <div style={{ display: 'flex', gap: 4, padding: '0 .4rem .5rem' }}>
              <button type="button" className="abtn abtn--sm" onClick={() => void copy(f.url)}>
                Copy link
              </button>
              <button type="button" className="abtn abtn--sm abtn--danger" onClick={() => void handleDelete(f.path)}>
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {BUILTIN_IMAGES.length > 0 ? (
        <>
          <h3 className="mono muted" style={{ margin: '1.8rem 0 .8rem' }}>
            Built-in images
          </h3>
          <div className="mgrid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(11rem, 1fr))' }}>
            {BUILTIN_IMAGES.map((f) => (
              <div key={f.path} className="mitem" style={{ cursor: 'default' }}>
                <img src={f.url} alt="" loading="lazy" />
                <span>{f.name}</span>
              </div>
            ))}
          </div>
        </>
      ) : null}
    </>
  );
}
