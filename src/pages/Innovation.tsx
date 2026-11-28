import { Link } from 'react-router-dom';
import { useContent } from '../context/Content';
import { Arrow, Img, PageHero, Reveal, Words, asList, pad } from '../components/ui';

export default function Innovation() {
  const { block, list } = useContent();
  const areas = list('innovation');

  return (
    <>
      <PageHero index="02" label="Research" title={block('innovation.title')} intro={block('innovation.intro')} />
      <section className="section">
        <div className="wrap">
          {areas.map((a, i) => (
            <article key={a.id} className="feature">
              <div className="num tabular-nums">{pad(i + 1)}</div>
              <div>
                <Words text={a.title as string} as="h3" className="h3" />
                <Reveal>
                  <p>{a.description}</p>
                  {asList(a.tags).length > 0 && (
                    <div className="meta-line">
                      {asList(a.tags).map((t, idx) => (
                        <span key={t}>
                          {idx > 0 ? <span className="meta-sep" aria-hidden="true"> · </span> : null}
                          {t}
                        </span>
                      ))}
                    </div>
                  )}
                </Reveal>
              </div>
              <div className="feature__media">
                <Img src={a.image as string} alt={a.title as string} seed={a.title as string} />
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="cta">
        <div className="wrap">
          <Words text="Applied across live deployments." className="display" />
          <div className="cta__btns" style={{ marginTop: '2rem' }}>
            <Link to="/projects" className="btn btn--gold">
              View Selected Work <Arrow />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
