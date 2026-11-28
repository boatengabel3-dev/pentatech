import { Link, useParams } from 'react-router-dom';
import { useContent } from '../context/Content';
import { Arrow, Eyebrow, Img, Reveal, SmartLink, asList } from '../components/ui';
import NotFound from './NotFound';

export default function ProjectDetail() {
  const { id } = useParams();
  const { list } = useContent();
  const projects = list('projects');
  const idx = projects.findIndex((p) => p.id === id);
  if (idx < 0) return <NotFound />;
  const p = projects[idx];
  const next = projects[(idx + 1) % projects.length];

  return (
    <>
      <header className="page-hero">
        <div className="wrap">
          <Link to="/projects" className="link-arrow" style={{ marginBottom: '2rem' }}>
            All Projects <Arrow up />
          </Link>
          <div>
            <Eyebrow>{p.category}</Eyebrow>
          </div>
          <h1 className="display">{p.title as string}</h1>
          <div className="facts">
            <div>
              <span className="meta-label">Status</span>
              <b>{p.status || '—'}</b>
            </div>
            <div>
              <span className="meta-label">Year</span>
              <b className="tabular-nums">{p.year || '—'}</b>
            </div>
            <div>
              <span className="meta-label">Lead Division</span>
              <b>{p.lead || '—'}</b>
            </div>
            <div>
              <span className="meta-label">Classification</span>
              <b>{p.category || '—'}</b>
            </div>
          </div>
        </div>
      </header>

      <div className="wrap" style={{ paddingBlock: 'clamp(2rem, 5vw, 4rem)' }}>
        <Reveal>
          <div
            className={`coverbox ${p.imageFit === 'contain' ? 'coverbox--contain' : ''}`}
            style={p.imageBg ? { background: p.imageBg as string } : undefined}
          >
            <Img src={p.image as string} alt={p.title as string} seed={p.title as string} priority />
          </div>
        </Reveal>
      </div>

      <section className="section">
        <div className="wrap prose">
          <Eyebrow>Technical Brief</Eyebrow>
          <div>
            <p>{p.description || p.summary}</p>
            {asList(p.tags).length > 0 && (
              <div className="meta-line" style={{ marginTop: '2rem' }}>
                {asList(p.tags).map((t, i) => (
                  <span key={t}>
                    {i > 0 ? <span className="meta-sep" aria-hidden="true"> · </span> : null}
                    {t}
                  </span>
                ))}
              </div>
            )}
            <div style={{ display: 'flex', gap: '1.2rem', flexWrap: 'wrap', marginTop: '2.2rem' }}>
              {p.demoUrl && p.demoUrl !== '#' ? (
                <SmartLink to={p.demoUrl as string} className="btn btn--gold">
                  Live System <Arrow up />
                </SmartLink>
              ) : null}
              {p.repoUrl && p.repoUrl !== '#' ? (
                <SmartLink to={p.repoUrl as string} className="btn">
                  Source Repository <Arrow up />
                </SmartLink>
              ) : null}
            </div>
          </div>
        </div>
      </section>

      {next && next.id !== p.id ? (
        <Link to={`/projects/${next.id}`} className="cta" style={{ display: 'block', borderTop: '1px solid var(--line)' }}>
          <div className="wrap">
            <span className="meta-label">Next Case Study</span>
            <p className="display" style={{ margin: '0.8rem auto 0', color: 'var(--fg)', maxWidth: '18ch' }}>
              {next.title}
            </p>
          </div>
        </Link>
      ) : null}
    </>
  );
}
