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
              <div className="year">{a.year}</div>
              <div>
                <span className={`badge mono badge--${a.tier || 'finalist'}`}>{a.position || a.tier}</span>
                <h3 className="h3" style={{ margin: '1rem 0 0.5rem' }}>
                  {a.title}
                </h3>
                <span className="mono muted">
                  {[a.issuer, a.category, a.date].filter(Boolean).join(' · ')}
                </span>
              </div>
              <p>{a.description}</p>
              <div>
                {a.image ? (
                  <div className="feature__media" style={{ aspectRatio: '4/3' }}>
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
