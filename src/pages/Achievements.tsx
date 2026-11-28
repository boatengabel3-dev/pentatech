import { useContent } from '../context/Content';
import { Img, PageHero, Reveal } from '../components/ui';

export default function Achievements() {
  const { block, list } = useContent();
  const items = list('achievements');

  return (
    <>
      <PageHero index="03" label="Recognition" title={block('achievements.title')} intro={block('achievements.intro')} />
      <section className="section">
        <div className="wrap">
          {items.length === 0 ? <p className="muted">Achievements will appear here.</p> : null}
          {items.map((a) => (
            <Reveal key={a.id} className="timeline-row">
              <div className="year tabular-nums">{a.year}</div>
              <div>
                <div className="meta-line" style={{ marginBottom: '0.6rem' }}>
                  <span style={{ color: 'var(--gold-soft)', fontWeight: 500 }}>{a.position || a.tier}</span>
                  {a.issuer ? (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>{a.issuer}</span>
                    </>
                  ) : null}
                </div>
                <h3 className="h3" style={{ margin: '0 0 0.5rem' }}>
                  {a.title}
                </h3>
                <span className="muted" style={{ fontSize: '0.85rem' }}>
                  {[a.category, a.date].filter(Boolean).join(' · ')}
                </span>
              </div>
              <p>{a.description}</p>
              <div>
                {a.image ? (
                  <div
                    className={`feature__media ${a.imageFit === 'contain' ? 'feature__media--contain' : ''}`}
                    style={{
                      aspectRatio: '16 / 10',
                      ...(a.imageBg ? { background: a.imageBg as string } : {}),
                    }}
                  >
                    <Img src={a.image as string} alt={a.title as string} />
                  </div>
                ) : null}
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
