import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useContent } from '../context/Content';
import { Img, PageHero, Reveal, pad } from '../components/ui';

export default function Projects() {
  const { block, list } = useContent();
  const projects = list('projects');
  const [filter, setFilter] = useState('All');

  const statuses = useMemo(
    () => ['All', ...Array.from(new Set(projects.map((p) => p.status as string).filter(Boolean)))],
    [projects],
  );
  const shown = filter === 'All' ? projects : projects.filter((p) => p.status === filter);

  return (
    <>
      <PageHero index="01" label="Work" title={block('projects.title')} intro={block('projects.intro')} />
      <section className="section">
        <div className="wrap">
          {statuses.length > 2 && (
            <div className="tags" style={{ marginBottom: '3rem' }} role="tablist" aria-label="Filter by status">
              {statuses.map((s) => (
                <button
                  key={s}
                  role="tab"
                  aria-selected={filter === s}
                  className="mono"
                  onClick={() => setFilter(s)}
                  style={{
                    padding: '0.5rem 1rem',
                    border: '1px solid ' + (filter === s ? 'var(--gold-soft)' : 'var(--line-strong)'),
                    borderRadius: 999,
                    color: filter === s ? 'var(--gold-soft)' : 'var(--muted)',
                  }}
                >
                  {s}
                </button>
              ))}
            </div>
          )}
          {shown.length === 0 ? (
            <p className="muted">No projects to show yet.</p>
          ) : (
            <div className="cards">
              {shown.map((p, i) => (
                <Reveal key={p.id} delay={(i % 2) * 0.1}>
                  <Link to={`/projects/${p.id}`} className="card">
                    <div className="card__media">
                      <Img src={p.image as string} alt={p.title as string} seed={p.title as string} />
                      {p.status ? <span className="card__status mono">{p.status}</span> : null}
                    </div>
                    <div className="card__body">
                      <div>
                        <h3 className="h3">{p.title}</h3>
                        <p>{p.summary}</p>
                      </div>
                      <span className="mono muted">
                        {pad(i + 1)} / {p.year}
                      </span>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
