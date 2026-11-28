import { useMemo, useState } from 'react';
import { useContent } from '../context/Content';
import { BLOCKS, BLOCK_GROUPS } from '../lib/blocks';
import { resetBlock, saveBlocks } from '../lib/store';
import { ImageField, errMsg, useConfirm, useToast } from './ui';

export default function CopyPage() {
  const { rawBlocks, block, refresh } = useContent();
  const toast = useToast();
  const confirm = useConfirm();
  const [group, setGroup] = useState(BLOCK_GROUPS[0]);
  const [draft, setDraft] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);

  const blocks = useMemo(() => BLOCKS.filter((b) => b.group === group), [group]);
  const dirty = Object.keys(draft).length;
  const valueOf = (key: string) => (key in draft ? draft[key] : block(key));

  async function save() {
    setBusy(true);
    try {
      await saveBlocks(draft);
      await refresh();
      setDraft({});
      toast.ok('Saved. The website is updated.');
    } catch (e) {
      toast.err(errMsg(e));
    } finally {
      setBusy(false);
    }
  }

  async function reset(key: string) {
    try {
      await resetBlock(key);
      setDraft((d) => {
        const n = { ...d };
        delete n[key];
        return n;
      });
      await refresh();
      toast.ok('Restored the original text.');
    } catch (e) {
      toast.err(errMsg(e));
    }
  }

  async function switchGroup(g: string) {
    if (g === group) return;
    if (dirty) {
      const ok = await confirm({
        title: 'Discard unsaved changes?',
        message: 'You have unsaved changes in this section. Switching tabs will discard them.',
        confirmLabel: 'Switch anyway',
        danger: true,
      });
      if (!ok) return;
    }
    setDraft({});
    setGroup(g);
  }

  return (
    <>
      <div className="adm__bar">
        <div>
          <h1>Site text & images</h1>
          <p className="adm__sub" style={{ marginBottom: 0 }}>
            Edit every headline, paragraph, link and hero image on the website. Tip: wrap words in *stars* in a title to
            make them italic gold.
          </p>
        </div>
        <button type="button" className="abtn abtn--gold" disabled={!dirty || busy} onClick={() => void save()}>
          {busy ? 'Saving…' : dirty ? `Save ${dirty} change${dirty > 1 ? 's' : ''}` : 'No changes'}
        </button>
      </div>

      <div className="tabs">
        {BLOCK_GROUPS.map((g) => (
          <button type="button" key={g} className={g === group ? 'on' : ''} onClick={() => void switchGroup(g)}>
            {g}
          </button>
        ))}
      </div>

      <div className="acard" style={{ padding: '1.2rem' }}>
        <div className="aform copygrid">
          {blocks.map((b) => {
            const edited = b.key in rawBlocks && rawBlocks[b.key] !== '';
            const inputId = `copy-${b.key}`;
            return (
              <div key={b.key} className={b.type !== 'text' ? 'wide' : ''}>
                <div className="copyfield__head">
                  <label className="lbl" htmlFor={inputId}>
                    {b.label} {edited ? <span className="edited">· edited</span> : null}
                  </label>
                  {edited ? (
                    <button type="button" className="abtn abtn--sm" onClick={() => void reset(b.key)}>
                      Restore original
                    </button>
                  ) : null}
                </div>
                {b.type === 'image' ? (
                  <ImageField value={valueOf(b.key)} onChange={(v) => setDraft((d) => ({ ...d, [b.key]: v }))} />
                ) : b.type === 'textarea' ? (
                  <textarea
                    id={inputId}
                    value={valueOf(b.key)}
                    onChange={(e) => setDraft((d) => ({ ...d, [b.key]: e.target.value }))}
                  />
                ) : (
                  <input
                    id={inputId}
                    type="text"
                    value={valueOf(b.key)}
                    onChange={(e) => setDraft((d) => ({ ...d, [b.key]: e.target.value }))}
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}
