import { useMemo, useState } from 'react';
import { useContent } from '../context/Content';
import { BLOCKS, BLOCK_GROUPS } from '../lib/blocks';
import { resetBlock, saveBlocks } from '../lib/store';
import { ImageField, errMsg, useToast } from './ui';

export default function CopyPage() {
  const { rawBlocks, block, refresh } = useContent();
  const toast = useToast();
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

  function switchGroup(g: string) {
    if (dirty && !window.confirm('You have unsaved changes in this section. Switch anyway? They will be lost.')) return;
    setDraft({});
    setGroup(g);
  }

  return (
    <>
      <div className="adm__bar">
        <div>
          <h1>Site text & images</h1>
          <p className="adm__sub" style={{ marginBottom: 0 }}>
            Edit every headline, paragraph, link and hero image on the website. Tip: wrap words in *stars* in a title to make them italic gold.
          </p>
        </div>
        <button className="abtn abtn--gold" disabled={!dirty || busy} onClick={save}>
          {busy ? 'Saving…' : dirty ? `Save ${dirty} change${dirty > 1 ? 's' : ''}` : 'No changes'}
        </button>
      </div>

      <div className="tabs">
        {BLOCK_GROUPS.map((g) => (
          <button key={g} className={g === group ? 'on' : ''} onClick={() => switchGroup(g)}>
            {g}
          </button>
        ))}
      </div>

      <div className="acard" style={{ padding: '1.2rem' }}>
        <div className="aform copygrid">
          {blocks.map((b) => {
            const edited = b.key in rawBlocks && rawBlocks[b.key] !== '';
            return (
              <div key={b.key} className={b.type !== 'text' ? 'wide' : ''}>
                <label className="lbl">
                  {b.label} {edited ? <span className="edited">· edited</span> : null}
                  {edited ? (
                    <button type="button" className="abtn abtn--sm" style={{ marginLeft: '.6rem' }} onClick={() => reset(b.key)}>
                      Restore original
                    </button>
                  ) : null}
                </label>
                {b.type === 'image' ? (
                  <ImageField value={valueOf(b.key)} onChange={(v) => setDraft((d) => ({ ...d, [b.key]: v }))} />
                ) : b.type === 'textarea' ? (
                  <textarea value={valueOf(b.key)} onChange={(e) => setDraft((d) => ({ ...d, [b.key]: e.target.value }))} />
                ) : (
                  <input type="text" value={valueOf(b.key)} onChange={(e) => setDraft((d) => ({ ...d, [b.key]: e.target.value }))} />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}
