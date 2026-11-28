import { createContext, useCallback, useContext, useEffect, useRef, useState, type DragEvent, type ReactNode } from 'react';
import { BUILTIN_IMAGES, listMedia, uploadImage } from '../lib/store';
import type { MediaFile } from '../lib/types';

// ------------------------------------------------------------------ toasts
interface ToastCtx {
  ok: (m: string) => void;
  err: (m: string) => void;
}
const T = createContext<ToastCtx>({ ok: () => {}, err: () => {} });
export const useToast = () => useContext(T);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [t, setT] = useState<{ kind: 'ok' | 'err'; msg: string } | null>(null);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => {
    return () => window.clearTimeout(timer.current);
  }, []);

  const show = useCallback((kind: 'ok' | 'err', msg: string) => {
    setT({ kind, msg });
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setT(null), kind === 'err' ? 7000 : 2800);
  }, []);

  return (
    <T.Provider value={{ ok: (m) => show('ok', m), err: (m) => show('err', m) }}>
      {children}
      {t ? (
        <div className={`toast ${t.kind}`} role="status">
          {t.msg}
        </div>
      ) : null}
    </T.Provider>
  );
}

export const errMsg = (e: unknown) => (e instanceof Error ? e.message : 'Something went wrong.');

// ------------------------------------------------------------------ in-app confirm dialog (iframe-safe)
interface ConfirmRequest {
  title?: string;
  message: string;
  confirmLabel?: string;
  danger?: boolean;
  resolve: (ok: boolean) => void;
}

type ConfirmFn = (opts: string | { title?: string; message: string; confirmLabel?: string; danger?: boolean }) => Promise<boolean>;

const ConfirmCtx = createContext<ConfirmFn | null>(null);

export function useConfirm(): ConfirmFn {
  const fn = useContext(ConfirmCtx);
  if (!fn) {
    return async (opts) => (typeof opts === 'string' ? true : true);
  }
  return fn;
}

export function ConfirmProvider({ children }: { children: ReactNode }) {
  const [req, setReq] = useState<ConfirmRequest | null>(null);

  const confirm = useCallback<ConfirmFn>((opts) => {
    const normalized = typeof opts === 'string' ? { message: opts } : opts;
    return new Promise<boolean>((resolve) => {
      setReq({ ...normalized, resolve });
    });
  }, []);

  const finish = (ok: boolean) => {
    if (!req) return;
    req.resolve(ok);
    setReq(null);
  };

  return (
    <ConfirmCtx.Provider value={confirm}>
      {children}
      {req ? (
        <Modal title={req.title ?? 'Confirm action'} onClose={() => finish(false)} small>
          <p className="muted" style={{ lineHeight: 1.6 }}>
            {req.message}
          </p>
          <div className="confirm-actions">
            <button type="button" className="abtn" onClick={() => finish(false)}>
              Cancel
            </button>
            <button
              type="button"
              className={`abtn ${req.danger ? 'abtn--danger' : 'abtn--gold'}`}
              onClick={() => finish(true)}
            >
              {req.confirmLabel ?? 'Confirm'}
            </button>
          </div>
        </Modal>
      ) : null}
    </ConfirmCtx.Provider>
  );
}

// ------------------------------------------------------------------ modal
export function Modal({
  title,
  onClose,
  children,
  small = false,
}: {
  title: string;
  onClose: () => void;
  children: ReactNode;
  small?: boolean;
}) {
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [onClose]);

  return (
    <div className="modal" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className={`modal__box ${small ? 'modal__box--sm' : ''}`} role="dialog" aria-modal="true" aria-label={title}>
        <div className="modal__head">
          <h2>{title}</h2>
          <button type="button" className="abtn abtn--sm" onClick={onClose}>
            Close
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

// ------------------------------------------------------------------ uploader
export function Uploader({ onDone, multiple = false }: { onDone: (files: MediaFile[]) => void; multiple?: boolean }) {
  const toast = useToast();
  const [over, setOver] = useState(false);
  const [busy, setBusy] = useState(false);
  const input = useRef<HTMLInputElement>(null);

  async function handle(files: FileList | File[]) {
    const arr = Array.from(files).filter((f) => f.type.startsWith('image/'));
    if (arr.length === 0) {
      toast.err('Please choose image files only.');
      return;
    }
    setBusy(true);
    const done: MediaFile[] = [];
    for (const f of multiple ? arr : arr.slice(0, 1)) {
      try {
        done.push(await uploadImage(f));
      } catch (e) {
        toast.err(`${f.name}: ${errMsg(e)}`);
      }
    }
    setBusy(false);
    if (done.length) {
      toast.ok(done.length === 1 ? 'Image uploaded.' : `${done.length} images uploaded.`);
      onDone(done);
    }
  }

  const drop = (e: DragEvent) => {
    e.preventDefault();
    setOver(false);
    void handle(e.dataTransfer.files);
  };

  return (
    <div
      className={`drop ${over ? 'over' : ''}`}
      onDragOver={(e) => {
        e.preventDefault();
        setOver(true);
      }}
      onDragLeave={() => setOver(false)}
      onDrop={drop}
    >
      <input
        ref={input}
        type="file"
        accept="image/*"
        multiple={multiple}
        hidden
        onChange={(e) => {
          if (e.target.files) void handle(e.target.files);
          e.target.value = '';
        }}
      />
      {busy ? (
        'Uploading…'
      ) : (
        <>
          Drag {multiple ? 'images' : 'an image'} here or{' '}
          <button type="button" className="abtn abtn--sm" onClick={() => input.current?.click()}>
            Choose from your device
          </button>
        </>
      )}
    </div>
  );
}

// ------------------------------------------------------------------ library picker
export function MediaPicker({ onPick, onClose }: { onPick: (url: string) => void; onClose: () => void }) {
  const toast = useToast();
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

  return (
    <Modal title="Choose an image" onClose={onClose}>
      <Uploader onDone={(f) => f[0] && onPick(f[0].url)} />
      <h3 className="mono muted" style={{ margin: '1.4rem 0 .6rem' }}>
        Your uploads
      </h3>
      {files === null ? (
        <p className="muted">Loading…</p>
      ) : files.length === 0 ? (
        <p className="muted">Nothing uploaded yet.</p>
      ) : (
        <div className="mgrid">
          {files.map((f) => (
            <button type="button" key={f.path} className="mitem" onClick={() => onPick(f.url)}>
              <img src={f.url} alt="" loading="lazy" />
              <span>{f.name}</span>
            </button>
          ))}
        </div>
      )}
      {BUILTIN_IMAGES.length > 0 ? (
        <>
          <h3 className="mono muted" style={{ margin: '1.4rem 0 .6rem' }}>
            Built-in images
          </h3>
          <div className="mgrid">
            {BUILTIN_IMAGES.map((f) => (
              <button type="button" key={f.path} className="mitem" onClick={() => onPick(f.url)}>
                <img src={f.url} alt="" loading="lazy" />
                <span>{f.name}</span>
              </button>
            ))}
          </div>
        </>
      ) : null}
    </Modal>
  );
}

// ------------------------------------------------------------------ image field
export function ImageField({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const [picking, setPicking] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const toast = useToast();
  const [busy, setBusy] = useState(false);

  async function upload(file: File) {
    setBusy(true);
    try {
      const m = await uploadImage(file);
      onChange(m.url);
      toast.ok('Image uploaded.');
    } catch (e) {
      toast.err(errMsg(e));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="imgf">
      <div className="imgf__prev">{value ? <img src={value} alt="" /> : 'No image'}</div>
      <div className="imgf__ctl">
        <div className="imgf__btns">
          <input
            ref={input}
            type="file"
            accept="image/*"
            hidden
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) void upload(f);
              e.target.value = '';
            }}
          />
          <button type="button" className="abtn abtn--gold abtn--sm" disabled={busy} onClick={() => input.current?.click()}>
            {busy ? 'Uploading…' : 'Upload image'}
          </button>
          <button type="button" className="abtn abtn--sm" onClick={() => setPicking(true)}>
            Library
          </button>
          {value ? (
            <button type="button" className="abtn abtn--sm abtn--danger" onClick={() => onChange('')}>
              Remove
            </button>
          ) : null}
        </div>
        <input type="text" placeholder="…or paste an image URL" value={value} onChange={(e) => onChange(e.target.value)} />
      </div>
      {picking ? (
        <MediaPicker
          onClose={() => setPicking(false)}
          onPick={(u) => {
            onChange(u);
            setPicking(false);
          }}
        />
      ) : null}
    </div>
  );
}
